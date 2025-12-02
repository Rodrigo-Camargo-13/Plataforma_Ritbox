import { Injectable } from '@angular/core';

export interface Aluna {
  id: string;
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  provider?: 'email' | 'google' | 'facebook';
  ativa: boolean;
  criadoEm: Date;
  ultimoAcesso?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AlunasService {
  private readonly STORAGE_KEY = 'gabifit_alunas';
  private readonly CURRENT_USER_KEY = 'ritbox_user_token';

  constructor() {
    this.inicializarDadosTeste();
  }

  // Inicializa com alguns dados de teste
  private inicializarDadosTeste(): void {
    const alunas = this.getTodasAlunas();
    if (alunas.length === 0) {
      const alunasTeste: Aluna[] = [
        {
          id: this.gerarId(),
          nome: 'Maria Silva',
          email: 'maria@email.com',
          senha: '123456',
          provider: 'email',
          ativa: true,
          criadoEm: new Date('2025-11-15'),
          ultimoAcesso: new Date('2025-12-01')
        },
        {
          id: this.gerarId(),
          nome: 'Ana Santos',
          email: 'ana@email.com',
          senha: '123456',
          provider: 'email',
          ativa: true,
          criadoEm: new Date('2025-11-20'),
          ultimoAcesso: new Date('2025-11-30')
        },
        {
          id: this.gerarId(),
          nome: 'Julia Costa',
          email: 'julia@gmail.com',
          senha: '',
          provider: 'google',
          ativa: false,
          criadoEm: new Date('2025-11-25')
        }
      ];
      this.salvarAlunas(alunasTeste);
    }
  }

  private gerarId(): string {
    return 'aluna_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private salvarAlunas(alunas: Aluna[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(alunas));
  }

  // ===== CRUD =====

  getTodasAlunas(): Aluna[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return [];
    
    const alunas = JSON.parse(data) as Aluna[];
    return alunas.map(a => ({
      ...a,
      criadoEm: new Date(a.criadoEm),
      ultimoAcesso: a.ultimoAcesso ? new Date(a.ultimoAcesso) : undefined
    }));
  }

  getAlunasAtivas(): Aluna[] {
    return this.getTodasAlunas().filter(a => a.ativa);
  }

  getAlunaPorId(id: string): Aluna | undefined {
    return this.getTodasAlunas().find(a => a.id === id);
  }

  getAlunaPorEmail(email: string): Aluna | undefined {
    return this.getTodasAlunas().find(a => a.email.toLowerCase() === email.toLowerCase());
  }

  cadastrarAluna(dados: { nome: string; email: string; senha: string; provider?: 'email' | 'google' | 'facebook' }): { success: boolean; message: string; aluna?: Aluna } {
    // Verifica se email já existe
    const existente = this.getAlunaPorEmail(dados.email);
    if (existente) {
      return { success: false, message: 'Este email já está cadastrado' };
    }

    const novaAluna: Aluna = {
      id: this.gerarId(),
      nome: dados.nome,
      email: dados.email.toLowerCase(),
      senha: dados.senha,
      provider: dados.provider || 'email',
      ativa: true,
      criadoEm: new Date(),
      ultimoAcesso: new Date()
    };

    const alunas = this.getTodasAlunas();
    alunas.push(novaAluna);
    this.salvarAlunas(alunas);

    return { success: true, message: 'Cadastro realizado com sucesso!', aluna: novaAluna };
  }

  atualizarAluna(id: string, dados: Partial<Aluna>): Aluna | null {
    const alunas = this.getTodasAlunas();
    const index = alunas.findIndex(a => a.id === id);
    
    if (index === -1) return null;

    alunas[index] = { ...alunas[index], ...dados };
    this.salvarAlunas(alunas);
    
    return alunas[index];
  }

  removerAluna(id: string): boolean {
    const alunas = this.getTodasAlunas();
    const index = alunas.findIndex(a => a.id === id);
    
    if (index === -1) return false;

    alunas.splice(index, 1);
    this.salvarAlunas(alunas);
    
    return true;
  }

  toggleAlunaAtiva(id: string): boolean {
    const alunas = this.getTodasAlunas();
    const aluna = alunas.find(a => a.id === id);
    
    if (!aluna) return false;

    aluna.ativa = !aluna.ativa;
    this.salvarAlunas(alunas);
    
    return true;
  }

  // ===== AUTENTICAÇÃO =====

  login(email: string, senha: string): { success: boolean; message: string; aluna?: Aluna } {
    const aluna = this.getAlunaPorEmail(email);

    if (!aluna) {
      return { success: false, message: 'Email não encontrado' };
    }

    if (!aluna.ativa) {
      return { success: false, message: 'Sua conta está desativada. Entre em contato com o suporte.' };
    }

    if (aluna.provider !== 'email') {
      return { success: false, message: `Esta conta usa login via ${aluna.provider}` };
    }

    if (aluna.senha !== senha) {
      return { success: false, message: 'Senha incorreta' };
    }

    // Atualiza último acesso
    this.atualizarAluna(aluna.id, { ultimoAcesso: new Date() });

    // Salva sessão
    this.salvarSessao(aluna);

    return { success: true, message: 'Login realizado com sucesso!', aluna };
  }

  loginSocial(email: string, nome: string, provider: 'google' | 'facebook'): { success: boolean; message: string; aluna?: Aluna } {
    let aluna = this.getAlunaPorEmail(email);

    if (aluna) {
      // Usuário já existe
      if (!aluna.ativa) {
        return { success: false, message: 'Sua conta está desativada. Entre em contato com o suporte.' };
      }

      // Atualiza último acesso
      this.atualizarAluna(aluna.id, { ultimoAcesso: new Date() });
    } else {
      // Novo usuário via social
      const resultado = this.cadastrarAluna({
        nome,
        email,
        senha: '',
        provider
      });

      if (!resultado.success) {
        return resultado;
      }

      aluna = resultado.aluna;
    }

    if (aluna) {
      this.salvarSessao(aluna);
    }

    return { success: true, message: 'Login realizado com sucesso!', aluna };
  }

  private salvarSessao(aluna: Aluna): void {
    localStorage.setItem('ritbox_user_token', 'token_' + aluna.id + '_' + Date.now());
    localStorage.setItem('ritbox_user_email', aluna.email);
    localStorage.setItem('ritbox_user_name', aluna.nome);
    localStorage.setItem('ritbox_user_id', aluna.id);
    if (aluna.provider) {
      localStorage.setItem('ritbox_user_provider', aluna.provider);
    }
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    localStorage.removeItem('ritbox_user_name');
    localStorage.removeItem('ritbox_user_id');
    localStorage.removeItem('ritbox_user_provider');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('ritbox_user_token');
  }

  getUsuarioLogado(): { id: string; nome: string; email: string } | null {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) return null;

    return {
      id: localStorage.getItem('ritbox_user_id') || '',
      nome: localStorage.getItem('ritbox_user_name') || '',
      email: localStorage.getItem('ritbox_user_email') || ''
    };
  }

  // ===== ESTATÍSTICAS =====

  getEstatisticas(): { total: number; ativas: number; inativas: number; novasSemana: number } {
    const alunas = this.getTodasAlunas();
    const umaSemanaAtras = new Date();
    umaSemanaAtras.setDate(umaSemanaAtras.getDate() - 7);

    return {
      total: alunas.length,
      ativas: alunas.filter(a => a.ativa).length,
      inativas: alunas.filter(a => !a.ativa).length,
      novasSemana: alunas.filter(a => new Date(a.criadoEm) >= umaSemanaAtras).length
    };
  }
}