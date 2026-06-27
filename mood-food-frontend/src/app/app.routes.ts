import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { RecipeComponent } from './pages/recipe/recipe.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'landing', component: LandingComponent },
  { path: 'mood/:moodType', component: SuggestionsComponent },
  { path: 'recipe/:id', component: RecipeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }
];
