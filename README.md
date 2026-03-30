<div align="center">

# GabisFit | Plataforma RitBox

### Transforme seu corpo ao ritmo da musica

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com/)
[![Cloudflare R2](https://img.shields.io/badge/Cloudflare-R2-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://cloudflare.com/)

**[Acesse a Plataforma](https://gabisfit.com.br)** | **[Instagram](https://instagram.com/gabikanitzpersonal)** | **[WhatsApp](https://wa.me/5545991577228)**

---

**Plataforma SaaS de treinos fitness com metodologia exclusiva RitBox**

</div>

---

## Sobre o Projeto

**GabisFit** e uma plataforma completa de fitness digital com a metodologia **RitBox** - exercicios funcionais sincronizados com musica. A plataforma atende **10.000+ alunas ativas** com avaliacao media de **4.9 estrelas**.

### Diferenciais

- **Metodologia RitBox** - Treino funcional + musica = resultados reais
- **Multi-programas** - 5 dias, 21 dias, 30 dias, Bimestral (60 dias)
- **Streaming Profissional** - Videos em alta qualidade via Cloudflare R2
- **Gestao de Assinaturas** - Planos flexiveis com controle total
- **Painel Administrativo** - Dashboard completo para gestao

---

## Funcionalidades

### Area da Aluna

- Autenticacao segura (JWT)
- Dashboard personalizado
- Programas de treino por plano
- Player de video profissional
- Aulas ao vivo
- Cardapios nutricionais
- Mentoria premium

### Painel Administrativo

- Gestao completa de alunas
- Gerenciamento de aulas e videos
- Upload direto para Cloudflare R2
- Controle de planos e assinaturas
- Dashboard com metricas

### Programas Disponiveis

| Programa | Duracao | Aulas |
|----------|---------|-------|
| Desafio 5 Dias | 1 semana | 5 |
| Programa 21 Dias | 3 semanas | 15 |
| Programa 30 Dias | 4 semanas | 20 |
| Treino Bimestral | 8 semanas | 40 |
| Treino Abdomen | Continuo | 1+ |

---

## Arquitetura

![Arquitetura](https://mermaid.ink/img/pako:eNp1kk1uwzAMhK9CaJ0cwAu3QJEuuuiqmxqCIjE2EUsyJDpogeTupXLaJm28Evkxw-EQvohgHYlS7DXe0yA44ks0RDz4YDrU0g_oMHNSQyS0aEnI8Sg-0iF5BFnqJl3QJNF1JKF2lgj_NDWS0E1LQk-PJNSDSwbsLKZJuP0nibnXEQmtSJi4p3iExXjLMRlhcQmL67C4CYubsLgNi9uwyMLiLizuHqTFNjVLQqeWRBdJnCNJLpGkI5J8RJJ9RJKPSIoRSXERSTEiKS8iKUck5YikGpFUF5FUI5LqIpJqRFJdRFKNSKp_SFbohNXao4QeuvS9RymVR11HvJKl2trQKJX2FoO6lqVNAxqp9jT5oB12qTRz6HArrNzb5L3_-m2Fcp5h8JqE1T6NlB3S9MmgGqFw9hP6aD9FU0upbTQ4pxfjYS_0E7rz9xu6lK5f)

---

## Stack Tecnologica

### Frontend
| Tecnologia | Versao | Proposito |
|------------|--------|-----------|
| Angular | 18.x | Framework SPA |
| TypeScript | 5.x | Linguagem |
| SCSS | 1.x | Estilizacao |
| RxJS | 7.x | Reatividade |

### Backend
| Tecnologia | Versao | Proposito |
|------------|--------|-----------|
| Node.js | 20.x | Runtime |
| Express | 4.x | Framework HTTP |
| MySQL | 8.0 | Banco de Dados |
| JWT | - | Autenticacao |
| Bcrypt | - | Criptografia |
| AWS SDK | 3.x | Integracao R2 |

### Infraestrutura
| Servico | Proposito |
|---------|-----------|
| VPS Ubuntu 24.04 | Hospedagem |
| Nginx | Reverse Proxy |
| PM2 | Process Manager |
| Cloudflare R2 | Object Storage |
| Lets Encrypt | SSL/TLS |

---

## Estrutura do Projeto
```
ritbox-platform/
|
+-- src/
|   +-- app/
|   |   +-- admin/                    # Modulo administrativo
|   |   |   +-- guards/               # Guards de autenticacao
|   |   |   +-- models/               # Interfaces e tipos
|   |   |   +-- pages/                # Paginas do admin
|   |   |   |   +-- admin-dashboard/
|   |   |   |   +-- admin-login/
|   |   |   |   +-- editar-aula/
|   |   |   |   +-- gerenciar-alunas/
|   |   |   |   +-- gerenciar-aulas/
|   |   |   |   +-- nova-aula/
|   |   |   +-- services/             # Servicos do admin
|   |   |
|   |   +-- guards/                   # Guards globais
|   |   |   +-- aluna.guard.ts
|   |   |   +-- auth.guard.ts
|   |   |   +-- videos.guard.ts
|   |   |
|   |   +-- pages/                    # Paginas publicas
|   |   |   +-- home/
|   |   |   +-- hub/
|   |   |   +-- login/
|   |   |   +-- programas/
|   |   |   +-- video-player/
|   |   |   +-- treino-bimestral/
|   |   |
|   |   +-- app.component.ts
|   |   +-- app.config.ts
|   |   +-- app.routes.ts
|   |
|   +-- assets/
|   |   +-- capas/                    # Thumbnails das aulas
|   |
|   +-- index.html
|   +-- styles.scss
|
+-- angular.json
+-- package.json
+-- tsconfig.json
```

---

## Instalacao
```bash
# Clone o repositorio
git clone https://github.com/Rodrigo-Camargo-13/Plataforma_Ritbox.git

# Acesse o diretorio
cd Plataforma_Ritbox

# Instale as dependencias
npm install --legacy-peer-deps

# Inicie o servidor de desenvolvimento
ng serve
```

**Acesso Local:** http://localhost:4200

---

## API Reference

### Autenticacao
| Metodo | Endpoint | Descricao |
|--------|----------|-----------|
| POST | /api/login | Login de aluna |
| POST | /api/cadastro | Cadastro de aluna |
| POST | /api/admin/login | Login administrativo |

### Alunas
| Metodo | Endpoint | Descricao |
|--------|----------|-----------|
| GET | /api/aluna/perfil | Dados da aluna logada |
| GET | /api/admin/alunas | Listar todas as alunas |
| POST | /api/admin/alunas/:id/liberar | Liberar acesso |

### Programas e Aulas
| Metodo | Endpoint | Descricao |
|--------|----------|-----------|
| GET | /api/programas | Listar programas disponiveis |
| GET | /api/programas/:programa/aulas | Aulas de um programa |
| GET | /api/aulas/:id/assistir | URL assinada do video |

---

## Seguranca

| Camada | Protecao |
|--------|----------|
| Transporte | SSL/TLS via Lets Encrypt |
| CDN | Cloudflare DDoS Protection |
| Autenticacao | JWT com expiracao |
| Senhas | Bcrypt (salt rounds: 10) |
| API | Rate Limiting |
| Videos | URLs assinadas com expiracao |

---

## Licenca

**Proprietary License** - Todos os direitos reservados.

Este software e propriedade exclusiva de **DataAccent Consultoria em TI**.

---

## Contato

<div align="center">

### DataAccent Consultoria em TI

**Email:** rodrigo.camargo@dataaccent.com.br

**Website:** [dataaccent.com.br](https://dataaccent.com.br)

---

### GabisFit

**Plataforma:** [gabisfit.com.br](https://gabisfit.com.br)

**Instagram:** [@gabikanitzpersonal](https://instagram.com/gabikanitzpersonal)

**WhatsApp:** [+55 45 99157-7228](https://wa.me/5545991577228)

---

*Desenvolvido por DataAccent | Foz do Iguacu, PR - Brasil*

</div>
