import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-progress-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './progress-tracker.component.html',
  styleUrls: ['./progress-tracker.component.css']
})
export class ProgressTrackerComponent {
  progress = {
    date: '',
    notes: '',
    mood: ''
  };

  saveProgress() {
    console.log('Progress saved:', this.progress);
    alert('Progress saved! 💖');
  }
}