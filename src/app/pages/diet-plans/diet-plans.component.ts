import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-diet-plans',
  standalone: true,
  imports: [CommonModule], // Add other modules here if needed
  templateUrl: './diet-plans.component.html',
  styleUrls: ['./diet-plans.component.css'] // ✅ Corrected from styleUrl
})
export class DietPlansComponent { }