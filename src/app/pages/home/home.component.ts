import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 🌿 Standalone feature components from sibling folders
import { DietPlansComponent } from '../diet-plans/diet-plans.component';         // 🥗 Nutrition tools
import { MindsetComponent } from '../mindset/mindset.component';                 // 🧠 Mental wellness
import { ExerciseLibraryComponent } from '../exercise-library/exercise-library.component'; // 🏋️ Fitness resources

// 🎨 Avatar Customizer
import { AvatarCustomizerComponent } from '../../shared/avatar-customizer/avatar-customizer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    DietPlansComponent,
    MindsetComponent,
    ExerciseLibraryComponent,
    AvatarCustomizerComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  savedAvatar = JSON.parse(localStorage.getItem('userAvatar') || '{}');
}