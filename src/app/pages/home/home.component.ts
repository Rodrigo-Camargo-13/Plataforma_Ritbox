import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('heroVideo') videoElement?: ElementRef<HTMLVideoElement>;

  // Menu mobile
  menuOpen = false;

  // Atalho secreto para admin
  private clickCount = 0;
  private clickTimer: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.playVideo();
    }, 500);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.playVideo();
    }, 1000);
  }

  playVideo(): void {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      video.muted = true;
      video.play().catch(err => {
        console.log('Autoplay bloqueado, tentando novamente...', err);
        document.addEventListener('click', () => {
          video.play();
        }, { once: true });
      });
    });
  }

  // Clique triplo no logo abre painel admin
  onLogoClick(): void {
    this.clickCount++;
    
    clearTimeout(this.clickTimer);
    this.clickTimer = setTimeout(() => {
      this.clickCount = 0;
    }, 1000);
    
    if (this.clickCount >= 3) {
      this.clickCount = 0;
      this.router.navigate(['/admin']);
    }
  }

  // Menu mobile
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}