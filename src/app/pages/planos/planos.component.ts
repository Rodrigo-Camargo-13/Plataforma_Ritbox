import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Plano {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  preco_promocional: string | null;
  dias: number;
  destaque: number;
  link_pagamento: string;
}

interface Usuario {
  id: number;
  nome: string;
  email: string;
  status: string;
  plano: string;
  assinatura_fim: string;
}

@Component({
  selector: 'app-planos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './planos.component.html',
  styleUrls: ['./planos.component.scss']
})
export class PlanosComponent implements OnInit {
  planos: Plano[] = [];
  planosFiltrados: Plano[] = [];
  loading = true;
  processando = false;
  planoSelecionado: number | null = null;
  usuarioAssinante = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.verificarAssinatura();
    this.carregarPlanos();
  }

  verificarAssinatura(): void {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) {
      this.usuarioAssinante = false;
      return;
    }

    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
    this.http.get<Usuario>('/api/me', { headers }).subscribe({
      next: (usuario) => {
        const temAssinaturaAtiva = usuario.status === 'ativa' && 
          usuario.assinatura_fim && 
          new Date(usuario.assinatura_fim) > new Date();
        this.usuarioAssinante = !!temAssinaturaAtiva;
        this.filtrarPlanos();
      },
      error: () => {
        this.usuarioAssinante = false;
        this.filtrarPlanos();
      }
    });
  }

  carregarPlanos(): void {
    this.http.get<Plano[]>('/api/planos').subscribe({
      next: (planos) => {
        this.planos = planos;
        this.filtrarPlanos();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  filtrarPlanos(): void {
    if (this.usuarioAssinante) {
      this.planosFiltrados = this.planos;
    } else {
      this.planosFiltrados = this.planos.filter(p => 
        !p.nome.toLowerCase().includes('renovação') && 
        !p.nome.toLowerCase().includes('renovacao')
      );
    }
  }

  getPreco(plano: Plano): number {
    const preco = plano.preco_promocional || plano.preco;
    return parseFloat(preco);
  }

  getPrecoOriginal(plano: Plano): string {
    return parseFloat(plano.preco).toFixed(2).replace('.', ',');
  }

  getPrecoParcelado(plano: Plano): string {
    const preco = this.getPreco(plano);
    const parcelas = this.getParcelas(plano);
    return (preco / parcelas).toFixed(2).replace('.', ',');
  }

  getParcelas(plano: Plano): number {
    if (plano.dias >= 365) return 12;
    if (plano.dias >= 90) return 3;
    return 1;
  }

  getEconomia(plano: Plano): number {
    if (!plano.preco_promocional) return 0;
    const original = parseFloat(plano.preco);
    const promocional = parseFloat(plano.preco_promocional);
    return Math.round(((original - promocional) / original) * 100);
  }

  getPrecoPorDia(plano: Plano): string {
    return (this.getPreco(plano) / plano.dias).toFixed(2).replace('.', ',');
  }

  formatarPreco(valor: number): string {
    return valor.toFixed(2).replace('.', ',');
  }

  assinar(plano: Plano): void {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) {
      alert('Faça login para assinar um plano');
      window.location.href = '/login';
      return;
    }

    if (!plano.link_pagamento) {
      alert('Link de pagamento não disponível. Entre em contato pelo WhatsApp.');
      return;
    }

    window.open(plano.link_pagamento, '_blank');
  }
}
