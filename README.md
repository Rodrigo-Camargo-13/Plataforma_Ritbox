<div align="center">

# 🏋️‍♀️ GabisFit | Plataforma RitBox

### Transforme seu corpo ao ritmo da música

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com/)
[![Cloudflare R2](https://img.shields.io/badge/Cloudflare-R2-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://cloudflare.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](LICENSE)

**[🌐 Acesse a Plataforma](https://gabisfit.com.br)** • **[📱 Instagram](https://instagram.com/gabikanitzpersonal)** • **[💬 WhatsApp](https://wa.me/5545991577228)**

---

**Plataforma SaaS de treinos fitness com metodologia exclusiva RitBox**

</div>

---

## 📋 Índice

- [Sobre](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Stack](#-stack-tecnológica)
- [Instalação](#-instalação)
- [API](#-api-reference)
- [Segurança](#-segurança)
- [Contato](#-contato)

---

## 🎯 Sobre o Projeto

**GabisFit** é uma plataforma completa de fitness digital com a metodologia **RitBox** - exercícios funcionais sincronizados com música. A plataforma atende **10.000+ alunas ativas** com avaliação média de **4.9 estrelas**.

### Diferenciais

- **Metodologia RitBox** → Treino funcional + música = resultados reais
- **Multi-programas** → 5 dias, 21 dias, 30 dias, Bimestral (60 dias)
- **Streaming Profissional** → Vídeos em alta qualidade via Cloudflare R2
- **Gestão de Assinaturas** → Planos flexíveis com controle total
- **Painel Administrativo** → Dashboard completo para gestão

---

## ✨ Funcionalidades

### Área da Aluna

- ✅ Autenticação segura (JWT)
- ✅ Dashboard personalizado
- ✅ Programas de treino por plano
- ✅ Player de vídeo profissional
- ✅ Aulas ao vivo
- ✅ Cardápios nutricionais
- ✅ Mentoria premium

### Painel Administrativo

- ✅ Gestão completa de alunas
- ✅ Gerenciamento de aulas e vídeos
- ✅ Upload direto para Cloudflare R2
- ✅ Controle de planos e assinaturas
- ✅ Dashboard com métricas

### Programas Disponíveis

| Programa | Duração | Aulas |
|----------|---------|-------|
| Desafio 5 Dias | 1 semana | 5 |
| Programa 21 Dias | 3 semanas | 15 |
| Programa 30 Dias | 4 semanas | 20 |
| Treino Bimestral | 8 semanas | 40 |
| Treino Abdômen | Contínuo | 1+ |

---

## 🏗 Arquitetura
`
                    ┌──────────────────────────────────┐
                    │         CLOUDFLARE CDN           │
                    │      (SSL/DDoS Protection)       │
                    └───────────────┬──────────────────┘
                                    │
                    ┌───────────────▼──────────────────┐
                    │            NGINX                 │
                    │   (Reverse Proxy / Load Balancer)│
                    └───────┬───────────────┬──────────┘
                            │               │
              ┌─────────────▼───┐     ┌─────▼─────────────┐
              │    FRONTEND     │     │     BACKEND       │
              │    Angular 18   │     │  Node.js/Express  │
              │    Port: 443    │     │    Port: 3000     │
              │                 │     │                   │
              │ • SPA           │     │ • RESTful API     │
              │ • Lazy Loading  │     │ • JWT Auth        │
              │ • Route Guards  │     │ • Rate Limiting   │
              └─────────────────┘     └────────┬──────────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    │                          │                          │
          ┌─────────▼─────────┐    ┌───────────▼───────────┐    ┌─────────▼─────────┐
          │      MySQL        │    │    Cloudflare R2      │    │       SMTP        │
          │       8.0         │    │                       │    │      Gmail        │
          │                   │    │                       │    │                   │
          │ • Alunas          │    │ • Vídeos              │    │ • Emails          │
          │ • Aulas           │    │ • Assets              │    │ • Recovery        │
          │ • Planos          │    │ • Capas               │    │ • Notificações    │
          └───────────────────┘    └───────────────────────┘    └───────────────────┘
`

---

## 🛠 Stack Tecnológica

### Frontend
| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| Angular | 18.x | Framework SPA |
| TypeScript | 5.x | Linguagem |
| SCSS | 1.x | Estilização |
| RxJS | 7.x | Reatividade |

### Backend
| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| Node.js | 20.x | Runtime |
| Express | 4.x | Framework HTTP |
| MySQL | 8.0 | Banco de Dados |
| JWT | - | Autenticação |
| Bcrypt | - | Criptografia |
| AWS SDK | 3.x | Integração R2 |

### Infraestrutura
| Serviço | Propósito |
|---------|-----------|
| VPS Ubuntu 24.04 | Hospedagem |
| Nginx | Reverse Proxy |
| PM2 | Process Manager |
| Cloudflare R2 | Object Storage |
| Let's Encrypt | SSL/TLS |

---

## 📁 Estrutura do Projeto
`
ritbox-platform/
│
├── src/
│   ├── app/
│   │   ├── admin/                    # Módulo administrativo
│   │   │   ├── guards/               # Guards de autenticação
│   │   │   ├── models/               # Interfaces e tipos
│   │   │   ├── pages/                # Páginas do admin
│   │   │   │   ├── admin-dashboard/
│   │   │   │   ├── admin-login/
│   │   │   │   ├── editar-aula/
│   │   │   │   ├── gerenciar-alunas/
│   │   │   │   ├── gerenciar-aulas/
│   │   │   │   └── nova-aula/
│   │   │   └── services/             # Serviços do admin
│   │   │
│   │   ├── guards/                   # Guards globais
│   │   │   ├── aluna.guard.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── videos.guard.ts
│   │   │
│   │   ├── pages/                    # Páginas públicas
│   │   │   ├── home/
│   │   │   ├── hub/
│   │   │   ├── login/
│   │   │   ├── programas/
│   │   │   ├── video-player/
│   │   │   ├── treino-bimestral/
│   │   │   └── ...
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── assets/
│   │   └── capas/                    # Thumbnails das aulas
│   │
│   ├── index.html
│   └── styles.scss
│
├── angular.json
├── package.json
└── tsconfig.json
`

---

## 🚀 Instalação
`ash
# Clone o repositório
git clone https://github.com/Rodrigo-Camargo-13/Plataforma_Ritbox.git

# Acesse o diretório
cd Plataforma_Ritbox

# Instale as dependências
npm install --legacy-peer-deps

# Inicie o servidor de desenvolvimento
ng serve
`

**Acesso Local:** http://localhost:4200

---

## 📚 API Reference

### Autenticação
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /api/login | Login de aluna |
| POST | /api/cadastro | Cadastro de aluna |
| POST | /api/admin/login | Login administrativo |

### Alunas
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/aluna/perfil | Dados da aluna logada |
| GET | /api/admin/alunas | Listar todas as alunas |
| POST | /api/admin/alunas/:id/liberar | Liberar acesso |

### Programas e Aulas
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/programas | Listar programas disponíveis |
| GET | /api/programas/:programa/aulas | Aulas de um programa |
| GET | /api/aulas/:id/assistir | URL assinada do vídeo |

---

## 🔒 Segurança

| Camada | Proteção |
|--------|----------|
| Transporte | SSL/TLS via Let's Encrypt |
| CDN | Cloudflare DDoS Protection |
| Autenticação | JWT com expiração |
| Senhas | Bcrypt (salt rounds: 10) |
| API | Rate Limiting |
| Vídeos | URLs assinadas com expiração |

---

## 📄 Licença

**Proprietary License** - Todos os direitos reservados.

Este software é propriedade exclusiva de **DataAccent Consultoria em TI**.

---

## 📞 Contato

<div align="center">

### DataAccent Consultoria em TI

📧 **Email:** rodrigo.camargo@dataaccent.com.br

🌐 **Website:** [dataaccent.com.br](https://dataaccent.com.br)

---

### GabisFit

🌐 **Plataforma:** [gabisfit.com.br](https://gabisfit.com.br)

📱 **Instagram:** [@gabikanitzpersonal](https://instagram.com/gabikanitzpersonal)

💬 **WhatsApp:** [+55 45 99157-7228](https://wa.me/5545991577228)

---

*Desenvolvido com 💜 por DataAccent | Foz do Iguaçu, PR - Brasil*

</div>
