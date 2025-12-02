import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Aula } from '../models/aula.model';

@Injectable({
  providedIn: 'root'
})
export class AulasService {
  private readonly STORAGE_KEY = 'gabifit_aulas';
  private aulasSubject = new BehaviorSubject<Aula[]>(this.carregarAulas());

  constructor() {
    // Inicializa com aulas de exemplo se não existir
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.inicializarAulasExemplo();
    }
  }

  // Observable para componentes se inscreverem
  get aulas$(): Observable<Aula[]> {
    return this.aulasSubject.asObservable();
  }

  // Retorna apenas aulas ativas (para alunas)
  getAulasAtivas(): Aula[] {
    return this.aulasSubject.value.filter(aula => aula.ativa);
  }

  // Retorna todas as aulas (para admin)
  getTodasAulas(): Aula[] {
    return this.aulasSubject.value;
  }

  // Busca aula por ID
  getAulaPorId(id: string): Aula | undefined {
    return this.aulasSubject.value.find(aula => aula.id === id);
  }

  // Adiciona nova aula
  adicionarAula(aula: Omit<Aula, 'id' | 'criadoEm' | 'atualizadoEm'>): Aula {
    const novaAula: Aula = {
      ...aula,
      id: this.gerarId(),
      criadoEm: new Date(),
      atualizadoEm: new Date()
    };

    const aulas = [...this.aulasSubject.value, novaAula];
    this.salvarAulas(aulas);
    return novaAula;
  }

  // Atualiza aula existente
  atualizarAula(id: string, dadosAtualizados: Partial<Aula>): Aula | null {
    const aulas = this.aulasSubject.value;
    const index = aulas.findIndex(a => a.id === id);
    
    if (index === -1) return null;

    aulas[index] = {
      ...aulas[index],
      ...dadosAtualizados,
      atualizadoEm: new Date()
    };

    this.salvarAulas(aulas);
    return aulas[index];
  }

  // Remove aula
  removerAula(id: string): boolean {
    const aulas = this.aulasSubject.value.filter(a => a.id !== id);
    
    if (aulas.length === this.aulasSubject.value.length) return false;
    
    this.salvarAulas(aulas);
    return true;
  }

  // Ativa/Desativa aula
  toggleAulaAtiva(id: string): Aula | null {
    const aula = this.getAulaPorId(id);
    if (!aula) return null;
    
    return this.atualizarAula(id, { ativa: !aula.ativa });
  }

  // Extrai ID do YouTube da URL
  extrairYoutubeId(url: string): string {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : '';
  }

  // Gera thumbnail do YouTube
  gerarThumbnail(youtubeId: string): string {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }

  // Filtra aulas por nível
  filtrarPorNivel(nivel: string): Aula[] {
    if (nivel === 'todos') {
      return this.getAulasAtivas();
    }
    return this.getAulasAtivas().filter(
      aula => aula.nivel.toLowerCase() === nivel.toLowerCase()
    );
  }

  // ===== MÉTODOS PRIVADOS =====

  private carregarAulas(): Aula[] {
    const dados = localStorage.getItem(this.STORAGE_KEY);
    if (!dados) return [];
    
    try {
      const aulas = JSON.parse(dados);
      // Converte strings de data para objetos Date
      return aulas.map((a: any) => ({
        ...a,
        criadoEm: new Date(a.criadoEm),
        atualizadoEm: new Date(a.atualizadoEm)
      }));
    } catch {
      return [];
    }
  }

  private salvarAulas(aulas: Aula[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(aulas));
    this.aulasSubject.next(aulas);
  }

  private gerarId(): string {
    return 'aula_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private inicializarAulasExemplo(): void {
    const aulasExemplo: Aula[] = [
      {
        id: 'aula_1',
        titulo: 'Treino RitBox - Gabi Kanitz',
        descricao: 'Treino com música ao vivo pela Gabi Kanitz',
        youtubeUrl: 'https://www.youtube.com/watch?v=rwIOXi2qqrg',
        youtubeId: 'rwIOXi2qqrg',
        thumbnail: 'https://img.youtube.com/vi/rwIOXi2qqrg/maxresdefault.jpg',
        duracao: '1 min',
        nivel: 'Iniciante',
        calorias: '50 kcal',
        categoria: 'RitBox',
        dicas: ['Mantenha o ritmo', 'Hidrate-se bem'],
        ativa: true,
        criadoEm: new Date(),
        atualizadoEm: new Date()
      },
      {
        id: 'aula_2',
        titulo: 'Dance Fitness - Ritmo Latino',
        descricao: 'Queime calorias dançando ao som de músicas latinas contagiantes',
        youtubeUrl: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ',
        youtubeId: '3JZ_D3ELwOQ',
        thumbnail: 'https://img.youtube.com/vi/3JZ_D3ELwOQ/maxresdefault.jpg',
        duracao: '20 min',
        nivel: 'Intermediario',
        calorias: '200 kcal',
        categoria: 'Dance',
        dicas: ['Siga o ritmo da música', 'Divirta-se!'],
        ativa: true,
        criadoEm: new Date(),
        atualizadoEm: new Date()
      },
      {
        id: 'aula_3',
        titulo: 'Cardio Explosivo - Sem Equipamento',
        descricao: 'Treino cardio intenso que não requer nenhum equipamento especial',
        youtubeUrl: 'https://www.youtube.com/watch?v=ml6cT4AZdqI',
        youtubeId: 'ml6cT4AZdqI',
        thumbnail: 'https://img.youtube.com/vi/ml6cT4AZdqI/maxresdefault.jpg',
        duracao: '30 min',
        nivel: 'Avancado',
        calorias: '350 kcal',
        categoria: 'Cardio',
        dicas: ['Faça aquecimento', 'Respeite seus limites'],
        ativa: true,
        criadoEm: new Date(),
        atualizadoEm: new Date()
      }
    ];

    this.salvarAulas(aulasExemplo);
  }
}