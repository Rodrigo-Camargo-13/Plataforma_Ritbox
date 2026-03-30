import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Produto {
  id: number;
  slug: string;
  nome: string;
  descricao: string;
  icone: string;
  cor: string;
  tipo: string;
  liberado: number;
  imagem?: string;
}

@Component({
  selector: 'app-hub',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hub.component.html',
  styleUrls: ['./hub.component.scss']
})
export class HubComponent implements OnInit {
  produtos: Produto[] = [];
  planoUsuario = '';
  diasRestantes = 0;
  assinaturaAtiva = false;
  loading = true;
  menuAberto = false;
  userEmail = '';
  temProdutosBloqueados = false;
  isPlanoCampanha = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.carregarProdutos();
    this.userEmail = localStorage.getItem('ritbox_user_email') || '';
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarProdutos(): void {
    this.http.get<any>('/api/meus-produtos', { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        this.produtos = res.produtos || [];
        this.planoUsuario = res.plano || '';
        this.diasRestantes = res.diasRestantes || 0;
        this.assinaturaAtiva = res.assinaturaAtiva;
        this.temProdutosBloqueados = this.produtos.some(p => !p.liberado);
        this.isPlanoCampanha = this.planoUsuario.toLowerCase().includes('campanha');
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.assinaturaAtiva = false;
      }
    });
  }

  abrirProduto(produto: Produto): void {
    if (!produto.liberado) {
      return;
    }
    switch (produto.slug) {
      case 'treino-30dias':
        this.router.navigate(['/programas'], { queryParams: { programa: '30dias' } });
        break;
      case 'treino-21dias':
        this.router.navigate(['/programas'], { queryParams: { programa: '21dias' } });
        break;
      case 'treino-5dias':
        this.router.navigate(['/programas'], { queryParams: { programa: '5dias' } });
        break;
      case 'treino-abdomen':
        this.router.navigate(['/treino-abdomen']);
        break;
      case 'aula-vivo':
        this.router.navigate(['/aula-vivo']);
        break;
      case 'cardapio':
        this.router.navigate(['/cardapio']);
        break;
      case 'treino-academia':
        this.router.navigate(['/treino-academia']);
        break;
      case 'treino-bimestral':
        this.router.navigate(['/treino-bimestral']);
        break;
      case 'mentoria':
        this.router.navigate(['/mentoria']);
        break;
      case 'campanha':
        this.router.navigate(['/campanha']);
        break;
      default:
        this.router.navigate(['/meus-treinos']);
    }
  }

  irParaPlanos(): void {
    this.router.navigate(['/planos']);
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    this.router.navigate(['/login']);
  }
}
