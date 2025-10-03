import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercise-library',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exercise-library.component.html',
  styleUrls: ['./exercise-library.component.css']
})
export class ExerciseLibraryComponent {
  exercises: { name: string; description: string; type: string }[] = [
    {
      name: 'Jumping Jacks',
      description: 'A full-body warm-up exercise.',
      type: 'Cardio'
    },
    {
      name: 'Plank',
      description: 'Core strengthening and stability.',
      type: 'Strength'
    },
    {
      name: 'Yoga Flow',
      description: 'Gentle stretching and mindfulness.',
      type: 'Flexibility'
    }
  ];
}