import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar-customizer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar-customizer.component.html',
  styleUrls: ['./avatar-customizer.component.css']
})
export class AvatarCustomizerComponent {
  avatarSettings = {
    skinTone: 'medium',
    hairstyle: 'curly',
    outfit: 'sparkle-tee',
    mood: 'confident'
  };

  saveAvatar() {
    localStorage.setItem('userAvatar', JSON.stringify(this.avatarSettings));
    alert('Your avatar has been saved! ✨');
  }
}