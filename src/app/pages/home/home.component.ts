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

  menuOpen = false;
  isLoggedIn = false;

  private clickCount = 0;
  private clickTimer: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkLogin();
    this.initVideo();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.playVideo();
    }, 500);
  }

  checkLogin(): void {
    const token = localStorage.getItem('ritbox_user_token');
    this.isLoggedIn = !!token;
  }

  initVideo(): void {
    setTimeout(() => {
      this.playVideo();
    }, 300);
  }

  playVideo(): void {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          console.log('Video playing');
        }).catch(err => {
          console.log('Autoplay blocked, waiting for interaction');
          const playOnInteraction = () => {
            video.play();
            document.removeEventListener('click', playOnInteraction);
            document.removeEventListener('touchstart', playOnInteraction);
          };
          document.addEventListener('click', playOnInteraction);
          document.addEventListener('touchstart', playOnInteraction);
        });
      }
    });
  }

  goToHub(): void {
    if (this.isLoggedIn) {
      this.router.navigate(['/hub']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    this.isLoggedIn = false;
    this.router.navigate(['/']);
  }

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

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
