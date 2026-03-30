import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Plano {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  preco_promocional: string | null;
  dias: number;
  ativo: number;
  destaque: number;
}

@Component({
  selector: 'app-gerenciar-planos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './gerenciar-planos.component.html',
  styleUrls: ['./gerenciar-planos.component.scss']
})
export class GerenciarPlanosComponent implements OnInit {
  planos: Plano[] = [];
  loading = true;
  showModal = false;
  editando = false;
  
  planoForm: Partial<Plano> = {
    nome: '',
    descricao: '',
    preco: '',
    preco_promocional: null,
    dias: 30,
    ativo: 1,
    destaque: 0
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.carregarPlanos();
  }

  get headers() {
    const token = localStorage.getItem('admin_token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }

  carregarPlanos(): void {
    this.http.get<Plano[]>('/api/admin/planos', { headers: this.headers }).subscribe({
      next: (planos) => {
        this.planos = planos;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  abrirModal(plano?: Plano): void {
    if (plano) {
      this.editando = true;
      this.planoForm = { ...plano };
    } else {
      this.editando = false;
      this.planoForm = { nome: '', descricao: '', preco: '', preco_promocional: null, dias: 30, ativo: 1, destaque: 0 };
    }
    this.showModal = true;
  }

  fecharModal(): void {
    this.showModal = false;
  }

  salvar(): void {
    const dados = {
      ...this.planoForm,
      preco_promocional: this.planoForm.preco_promocional || null
    };

    if (this.editando && this.planoForm.id) {
      this.http.put(`/api/admin/planos/${this.planoForm.id}`, dados, { headers: this.headers }).subscribe({
        next: () => {
          this.carregarPlanos();
          this.fecharModal();
        },
        error: () => alert('Erro ao atualizar plano')
      });
    } else {
      this.http.post('/api/admin/planos', dados, { headers: this.headers }).subscribe({
        next: () => {
          this.carregarPlanos();
          this.fecharModal();
        },
        error: () => alert('Erro ao criar plano')
      });
    }
  }

  toggleAtivo(plano: Plano): void {
    this.http.patch(`/api/admin/planos/${plano.id}/toggle`, {}, { headers: this.headers }).subscribe({
      next: () => this.carregarPlanos(),
      error: () => alert('Erro ao alterar status')
    });
  }

  excluir(plano: Plano): void {
    if (confirm(`Excluir plano "${plano.nome}"?`)) {
      this.http.delete(`/api/admin/planos/${plano.id}`, { headers: this.headers }).subscribe({
        next: () => this.carregarPlanos(),
        error: () => alert('Erro ao excluir plano')
      });
    }
  }

  formatarPreco(valor: string): string {
    return parseFloat(valor).toFixed(2).replace('.', ',');
  }
}
