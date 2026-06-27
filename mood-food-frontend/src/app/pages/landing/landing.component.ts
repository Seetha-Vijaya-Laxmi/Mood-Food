import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {
  moods = [
    { type: 'happy', icon: '😊', title: 'Happy', text: 'Boost your glowing energy' },
    { type: 'stressed', icon: '😟', title: 'Stressed', text: 'Soothe the mind & soul' },
    { type: 'focused', icon: '🤓', title: 'Focused', text: 'Sharpen your focus' },
    { type: 'sad', icon: '🙁', title: 'Sad', text: 'Warm your heart with a spell' }
  ];
}
