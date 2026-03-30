import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface Transformacao {
  id: number;
  nome: string;
  imagem: string;
  depoimento: string;
  tempo: string;
  programa: string;
}

@Component({
  selector: 'app-transformacoes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './transformacoes.component.html',
  styleUrls: ['./transformacoes.component.scss']
})
export class TransformacoesComponent {
  menuAberto = false;

  transformacoes: Transformacao[] = [
    {
      id: 2,
      nome: 'Carla Santos',
      imagem: 'assets/capas/Antes_depois_2.jpeg',
      depoimento: 'Depois de duas gestações achei que nunca mais teria meu corpo de volta. Com dedicação e os treinos da Gabi consegui superar minhas expectativas!',
      tempo: '5 meses',
      programa: 'Treino de Academia'
    },
    {
      id: 3,
      nome: 'Juliana Costa',
      imagem: 'assets/capas/Antes_depois_3.jpeg',
      depoimento: 'O diferencial é a música! Treinar no ritmo torna tudo mais leve e divertido. Emagreci 12kg e ganhei massa muscular. Estou amando meu novo corpo!',
      tempo: '4 meses',
      programa: 'Programa 30 Dias'
    },
    {
      id: 4,
      nome: 'Fernanda Lima',
      imagem: 'assets/capas/Antes_depois_4.jpeg',
      depoimento: 'Comecei sem acreditar muito, mas os resultados apareceram rápido. O suporte da equipe é sensacional. Vale cada centavo investido!',
      tempo: '2 meses',
      programa: 'Programa 5 Dias'
    },
    {
      id: 5,
      nome: 'Patricia Oliveira',
      imagem: 'assets/capas/Antes_depois_5.jpeg',
      depoimento: 'A combinação de treino + cardápio é perfeita! Finalmente entendi como funciona a reeducação alimentar. Perdi 20kg e mantenho há 6 meses!',
      tempo: '6 meses',
      programa: 'Cardápio Fit + Treinos'
    },
    {
      id: 6,
      nome: 'Renata Souza',
      imagem: 'assets/capas/Antes_depois_6.jpeg',
      depoimento: 'Aos 45 anos achei que era tarde demais. Estava completamente enganada! Os treinos são adaptáveis e consegui resultados incríveis. Gratidão eterna!',
      tempo: '5 meses',
      programa: 'Programa 30 Dias'
    }
  ];

  constructor(private router: Router) {}

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  irParaPlanos(): void {
    this.router.navigate(['/planos']);
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    this.router.navigate(['/login']);
  }
}
