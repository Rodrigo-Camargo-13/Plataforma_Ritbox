import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-mentoria',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mentoria.component.html',
  styleUrls: ['./mentoria.component.scss']
})
export class MentoriaComponent implements OnInit {
  menuAberto = false;
  whatsappLink = 'https://wa.me/5545991577228?text=Oi%20Gabi!%20Quero%20saber%20mais%20sobre%20a%20Mentoria%20Premium!';
  loading = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {}

  abrirWhatsApp(): void {
    window.open(this.whatsappLink, '_blank');
  }

  irParaHub(): void {
    this.router.navigate(['/hub']);
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    this.router.navigate(['/login']);
  }
}
