import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface DashboardData {
  aluna: {
    nome: string;
    email: string;
    plano: string;
    status: string;
    assinatura_inicio: string;
    assinatura_fim: string;
    diasRestantes: number;
  };
  estatisticas: {
    totalAulas: number;
    aulasConcluidas: number;
    percentualConcluido: number;
    caloriasQueimadas: number;
    tempoTreinado: number;
  };
  ultimasAulas: any[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  dashboardData: DashboardData | null = null;
  menuAberto = false;
  loading = true;
  userEmail = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }
    
    const userData = localStorage.getItem('ritbox_user_data');
    if (userData) {
      this.userEmail = JSON.parse(userData).email;
    }
    
    this.carregarDashboard();
  }

  carregarDashboard(): void {
    const token = localStorage.getItem('ritbox_user_token');
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
    
    this.http.get<DashboardData>('/api/dashboard', { headers }).subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar dashboard:', err);
        this.loading = false;
      }
    });
  }

  formatarData(data: string): string {
    if (!data) return '-';
    return new Date(data).toLocaleDateString('pt-BR');
  }

  formatarTempo(minutos: number): string {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    if (horas > 0) {
      return `${horas}h ${mins}min`;
    }
    return `${mins}min`;
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_data');
    this.router.navigate(['/login']);
  }
}
