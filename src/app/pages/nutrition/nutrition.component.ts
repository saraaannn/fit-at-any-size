import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nutrition',
  standalone: true,
  imports: [CommonModule], // Add other modules here if needed
  templateUrl: './nutrition.component.html',
  styleUrls: ['./nutrition.component.css'] // ✅ Corrected from styleUrl
})
export class NutritionComponent { }