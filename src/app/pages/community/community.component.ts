import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule], // Add other modules here if needed
  templateUrl: './community.component.html',
  styleUrls: ['./community.component.css'] // ✅ Fix: should be styleUrls (plural)
})
export class CommunityComponent { }