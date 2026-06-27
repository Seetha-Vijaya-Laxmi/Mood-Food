import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NewlineToBrPipe } from './newline-to-br.pipe';

type BookState = 'contents' | 'about' | 'feedback' | 'login' | 'blank';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NewlineToBrPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  isOpened = signal(false);
  isFullyOpened = signal(false);
  currentChapter = signal<BookState>('contents');
  isFlipping = signal(false);

  // Typewriter and Display
  displayText = signal('');
  isTyping = signal(false);
  private currentTypewriterId: any = null;

  chaptersText: Record<string, string> = {
    contents: 'Welcome, dear reader. Choose a chapter from the left to begin your journey.',
    about: 'Mood Food is a magical space where your emotions guide every bite.',
    feedback: 'Leave your mark in the margins.',
    login: 'Sign in to save your mood and favourites.',
    blank: ''
  };

  // Feedback form
  feedbackName = '';
  feedbackMessage = '';
  feedbackSubmitted = signal(false);

  openBook() {
    if (!this.isOpened()) {
      this.isOpened.set(true);
      // Wait for the cover flipping animation to complete (1.5s)
      setTimeout(() => {
        this.isFullyOpened.set(true);
        this.startTypewriter('contents');
      }, 1500);
    }
  }

  async navigateToChapter(chapter: BookState) {
    if (this.isFlipping() || this.currentChapter() === chapter) return;

    // Immediately clear pages
    this.currentChapter.set('blank');
    this.displayText.set('');
    this.isTyping.set(false);
    if (this.currentTypewriterId) {
      clearTimeout(this.currentTypewriterId);
    }

    this.isFlipping.set(true);

    // Wait for the multi-page flip animation to finish
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Now set the new state
    this.currentChapter.set(chapter);
    this.isFlipping.set(false);
    this.startTypewriter(chapter);
  }

  private startTypewriter(chapter: string) {
    const text = this.chaptersText[chapter];
    if (!text) return;

    this.isTyping.set(true);
    this.displayText.set('');
    let i = 0;

    const typeChar = () => {
      if (i < text.length) {
        this.displayText.update(current => current + text[i]);
        i++;
        this.currentTypewriterId = setTimeout(typeChar, 30);
      } else {
        this.isTyping.set(false);
      }
    };

    typeChar();
  }

  submitFeedback() {
    if (this.feedbackName.trim() && this.feedbackMessage.trim()) {
      this.feedbackSubmitted.set(true);
      console.log('Feedback submitted:', this.feedbackName, this.feedbackMessage);
    }
  }

  get nextChapterTarget(): BookState | null {
    const map: Record<BookState, BookState | null> = {
      'contents': 'about',
      'about': 'feedback',
      'feedback': 'login',
      'login': 'contents', // loop back to contents
      'blank': null
    };
    return map[this.currentChapter()];
  }
}