import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-video-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './video-demo.component.html',
  styleUrl: './video-demo.component.scss'
})
export class VideoDemoComponent {
  menuOpen: boolean = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}