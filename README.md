<div align="center">

# 🏋️‍♀️ GabisFit | Plataforma RitBox

### Transforme seu corpo ao ritmo da música

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com/)
[![Cloudflare R2](https://img.shields.io/badge/Cloudflare-R2-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://cloudflare.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](LICENSE)

[🌐 Acesse a Plataforma](https://gabisfit.com.br) • [📱 Instagram](https://instagram.com/gabikanitzpersonal) • [💬 WhatsApp](https://wa.me/5545991577228)

---

<img src="src/assets/gabisfit-logo.svg" alt="GabisFit Logo" width="200"/>

**Plataforma SaaS de treinos fitness com metodologia exclusiva RitBox**

</div>

---

## 📋 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Stack Tecnológica](#-stack-tecnológica)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Deploy](#-deploy)
- [API Reference](#-api-reference)
- [Segurança](#-segurança)
- [Roadmap](#-roadmap)
- [Contribuição](#-contribuição)
- [Licença](#-licença)
- [Contato](#-contato)

---

## 🎯 Sobre o Projeto

**GabisFit** é uma plataforma completa de fitness digital que oferece treinos exclusivos com a metodologia **RitBox** - uma combinação única de exercícios funcionais sincronizados com música. A plataforma atende mais de **10.000 alunas ativas** com avaliação média de **4.9 estrelas**.

### 🏆 Diferenciais

| Característica | Descrição |
|----------------|-----------|
| **Metodologia RitBox** | Treino funcional + música = resultados reais |
| **Multi-programas** | 5 dias, 21 dias, 30 dias, Bimestral (60 dias) |
| **Streaming Profissional** | Vídeos em alta qualidade via Cloudflare R2 |
| **Gestão de Assinaturas** | Planos flexíveis com controle total |
| **Painel Administrativo** | Dashboard completo para gestão |

---

## ✨ Funcionalidades

### 👤 Área da Aluna

`
✅ Autenticação segura (JWT)
✅ Dashboard personalizado
✅ Programas de treino por plano
✅ Player de vídeo profissional
✅ Acompanhamento de progresso
✅ Aulas ao vivo
✅ Cardápios nutricionais
✅ Mentoria premium
`

### 🔐 Painel Administrativo

`
✅ Gestão completa de alunas
✅ Gerenciamento de aulas e vídeos
✅ Upload direto para Cloudflare R2
✅ Controle de planos e assinaturas
✅ Liberação/bloqueio de acessos
✅ Dashboard com métricas
✅ Gestão de campanhas promocionais
`

### 📱 Programas Disponíveis

| Programa | Duração | Aulas | Descrição |
|----------|---------|-------|-----------|
| **Desafio 5 Dias** | 1 semana | 5 | Introdução à metodologia |
| **Programa 21 Dias** | 3 semanas | 15 | Transformação inicial |
| **Programa 30 Dias** | 4 semanas | 20 | Desafio completo |
| **Treino Bimestral** | 8 semanas | 40 | Programa avançado |
| **Treino Abdômen** | Contínuo | 1+ | Foco em core |
| **Campanha Sazonal** | Variável | 5 | Promoções especiais |

---

## 🏗 Arquitetura

`
┌─────────────────────────────────────────────────────────────────┐
│                        CLOUDFLARE CDN                           │
│                    (SSL/DDoS Protection)                        │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                         NGINX                                    │
│              (Reverse Proxy / Load Balancer)                     │
└─────────────────────────────────────────────────────────────────┘
                    │                       │
                    ▼                       ▼
┌─────────────────────────┐    ┌─────────────────────────┐
│     FRONTEND            │    │      BACKEND            │
│     Angular 18          │    │      Node.js/Express    │
│     Port: 443           │    │      Port: 3000         │
│                         │    │                         │
│  • SPA Architecture     │    │  • RESTful API          │
│  • Lazy Loading         │    │  • JWT Authentication   │
│  • Route Guards         │    │  • Rate Limiting        │
│  • Responsive Design    │    │  • CORS Protection      │
└─────────────────────────┘    └─────────────────────────┘
                                        │
                    ┌───────────────────┼───────────────────┐
                    ▼                   ▼                   ▼
          ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
          │   MySQL     │      │ Cloudflare  │      │   SMTP      │
          │   8.0       │      │     R2      │      │   Gmail     │
          │             │      │             │      │             │
          │  • Alunas   │      │  • Vídeos   │      │  • Emails   │
          │  • Aulas    │      │  • Assets   │      │  • Recovery │
          │  • Planos   │      │  • Capas    │      │  • Notif.   │
          └─────────────┘      └─────────────┘      └─────────────┘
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
├── 📂 src/
│   ├── 📂 app/
│   │   ├── 📂 admin/                    # Módulo administrativo
│   │   │   ├── 📂 guards/               # Guards de autenticação admin
│   │   │   ├── 📂 models/               # Interfaces e tipos
│   │   │   ├── 📂 pages/                # Páginas do admin
│   │   │   │   ├── admin-dashboard/
│   │   │   │   ├── admin-login/
│   │   │   │   ├── editar-aula/
│   │   │   │   ├── gerenciar-alunas/
│   │   │   │   ├── gerenciar-aulas/
│   │   │   │   ├── gerenciar-planos/
│   │   │   │   └── nova-aula/
│   │   │   └── 📂 services/             # Serviços do admin
│   │   │
│   │   ├── 📂 guards/                   # Guards globais
│   │   │   ├── aluna.guard.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── videos.guard.ts
│   │   │
│   │   ├── 📂 pages/                    # Páginas públicas e aluna
│   │   │   ├── aula-vivo/
│   │   │   ├── cadastro/
│   │   │   ├── campanha/
│   │   │   ├── cardapio/
│   │   │   ├── dashboard/
│   │   │   ├── home/
│   │   │   ├── hub/
│   │   │   ├── login/
│   │   │   ├── mentoria/
│   │   │   ├── planos/
│   │   │   ├── privacidade/
│   │   │   ├── programas/
│   │   │   ├── recuperacao-senha/
│   │   │   ├── redefinir-senha/
│   │   │   ├── sobre/
│   │   │   ├── termos/
│   │   │   ├── transformacoes/
│   │   │   ├── treino-abdomen/
│   │   │   ├── treino-academia/
│   │   │   ├── treino-bimestral/
│   │   │   ├── video-demo/
│   │   │   ├── video-player/
│   │   │   └── videos/
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── 📂 assets/
│   │   ├── 📂 capas/                    # Thumbnails das aulas
│   │   └── gabi-profile.jpg
│   │
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
│
├── 📄 angular.json
├── 📄 package.json
├── 📄 tsconfig.json
└── 📄 README.md
`

---

## 🚀 Instalação

### Pré-requisitos

`ash
node -v  # >= 20.x
npm -v   # >= 10.x
`

### Clone e Instalação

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

### Acesso Local

`
Frontend: http://localhost:4200
`

---

## ⚙️ Configuração

### Variáveis de Ambiente (Backend)

Crie um arquivo .env no diretório da API:

`nv
# Servidor
PORT=3000
NODE_ENV=production

# Banco de Dados
DB_HOST=localhost
DB_USER=gabifit_user
DB_PASSWORD=sua_senha_aqui
DB_NAME=gabifit

# JWT
JWT_SECRET=seu_jwt_secret_aqui

# Cloudflare R2
R2_ENDPOINT=https://seu-account-id.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=sua_access_key
R2_SECRET_ACCESS_KEY=sua_secret_key
R2_BUCKET=gabifit-videos

# SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_app_password
`

---

## 🌐 Deploy

### Build de Produção

`ash
# Build otimizado
ng build --configuration=production

# Os arquivos serão gerados em dist/ritbox-platform/browser/
`

### Deploy no Servidor

`ash
# Enviar para o servidor
scp -r dist/ritbox-platform/browser/* root@seu-servidor:/var/www/html/

# Reiniciar Nginx
ssh root@seu-servidor "systemctl restart nginx"
`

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
| POST | /api/admin/alunas/:id/bloquear | Bloquear acesso |

### Programas e Aulas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/programas | Listar programas disponíveis |
| GET | /api/programas/:programa/aulas | Aulas de um programa |
| GET | /api/aulas/:id/assistir | URL assinada do vídeo |

### Produtos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/meus-produtos | Produtos do plano da aluna |
| GET | /api/admin/produtos | Listar todos os produtos |

---

## 🔒 Segurança

### Medidas Implementadas

| Camada | Proteção |
|--------|----------|
| **Transporte** | SSL/TLS via Let's Encrypt |
| **CDN** | Cloudflare DDoS Protection |
| **Autenticação** | JWT com expiração |
| **Senhas** | Bcrypt (salt rounds: 10) |
| **API** | Rate Limiting |
| **CORS** | Origem restrita |
| **Vídeos** | URLs assinadas com expiração |

### Headers de Segurança

`
ginx
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
`

---

## 🗺 Roadmap

### Q2 2026
- [x] Módulo Treino Bimestral (60 dias)
- [x] Sistema de campanhas sazonais
- [x] Upload direto para R2
- [ ] App mobile (React Native)

### Q3 2026
- [ ] Sistema de gamificação
- [ ] Integração com wearables
- [ ] Chat com personal trainer
- [ ] Pagamentos via Stripe

### Q4 2026
- [ ] Multi-idiomas (EN/ES)
- [ ] Treinos com IA
- [ ] Comunidade de alunas
- [ ] Marketplace de produtos

---

## 🤝 Contribuição

Este é um projeto proprietário. Para contribuições ou parcerias:

1. Entre em contato pelo email abaixo
2. Assine o NDA (Non-Disclosure Agreement)
3. Receba acesso ao ambiente de desenvolvimento

---

## 📄 Licença

**Proprietary License** - Todos os direitos reservados.

Este software é propriedade exclusiva de **DataAccent Consultoria em TI**.
Não é permitida a cópia, modificação, distribuição ou uso sem autorização expressa.

---

## 📞 Contato

<div align="center">

### DataAccent Consultoria em TI

| Canal | Contato |
|-------|---------|
| 📧 Email | rodrigo.camargo@dataaccent.com.br |
| 🌐 Website | [dataaccent.com.br](https://dataaccent.com.br) |
| 💼 LinkedIn | [Rodrigo Pimentel de Camargo](https://linkedin.com/in/rodrigo-camargo) |

---

### GabisFit

| Canal | Contato |
|-------|---------|
| 🌐 Plataforma | [gabisfit.com.br](https://gabisfit.com.br) |
| 📱 Instagram | [@gabikanitzpersonal](https://instagram.com/gabikanitzpersonal) |
| 💬 WhatsApp | [+55 45 99157-7228](https://wa.me/5545991577228) |
| 🎵 TikTok | [@gabi.kanitz.coach](https://tiktok.com/@gabi.kanitz.coach) |

---

<sub>Desenvolvido com 💜 por **DataAccent** | Foz do Iguaçu, PR - Brasil</sub>

</div>
