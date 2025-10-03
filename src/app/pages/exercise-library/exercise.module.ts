import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExerciseLibraryComponent } from './exercise-library.component';

@NgModule({
  declarations: [ExerciseLibraryComponent],
  imports: [CommonModule],
  exports: [ExerciseLibraryComponent] // Optional: if you want to use it elsewhere
})
export class ExerciseModule {}