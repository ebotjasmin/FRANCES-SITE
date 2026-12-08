# 🇫🇷 Doutor Francês

> Deux fondateurs, une même passion.

Plataforma web educacional desenvolvida para facilitar
o aprendizado da língua francesa por meio de aulas
personalizadas, materiais didáticos e experiências
interativas.

🌐 **Site oficial:** https://doutor-frances.pages.dev/

---

## Sobre o projeto

O Doutor Francês é uma escola de francês online que
tem como objetivo proporcionar uma aprendizagem prática,
acessível e personalizada para estudantes brasileiros.

A plataforma foi desenvolvida com foco em desempenho,
segurança, responsividade, acessibilidade e escalabilidade.

## Fundadores

### Prince Dieuveille Lebo Dimina

- Fundador e CEO
- Professor nativo de francês
- Médico em formação no Brasil

### Jasmin Dalbergia Ebot

- Cofundador
- Professor de francês
- Graduando em Engenharia da Computação

---

## Stack tecnológica

### Front-end

- HTML5
- CSS3
- JavaScript
- TypeScript
- React
- Next.js 16.5
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Fontsource

### Arquitetura e processamento

- Node.js
- Next.js Server Components
- Static Site Generation (SSG)
- Static Export
- Component-Based Architecture

A versão atual utiliza uma arquitetura estática,
sem necessidade de um servidor back-end permanente
ou banco de dados próprio.

### DevOps e infraestrutura

- Linux Ubuntu
- Bash
- Python
- Git
- GitHub
- Cloudflare Pages
- CI/CD
- npm
- Turbopack
- ESLint

### Integrações externas

- WhatsApp Business — Click to Chat
- Google Analytics 4
- Google Search Console
- Google PageSpeed Insights

### Otimização multimídia

- WebP
- FFmpeg
- MP4 / H.264
- Lazy Loading
- Otimização de fontes

---

## Arquitetura do sistema

```mermaid
flowchart TD
    A[Visitantes e alunos] --> B[Cloudflare CDN]
    B --> C[Next.js Static Export]
    C --> D[React e TypeScript]
    D --> E[Cursos]
    D --> F[Teste de nivel]
    D --> G[Pre-matricula]
    D --> H[Biblioteca e livraria]
    D --> I[Blog]
    G --> J[WhatsApp]
    D --> K[Google Analytics]
```

---

## Funcionalidades

- Página institucional responsiva
- Apresentação dos fundadores
- Catálogo de cursos de francês
- Aulas individuais e em grupo
- Cursos de conversação
- Preparação para TCF e DELF
- Francês para crianças e adolescentes
- Francês para viagens e imigração
- Francês para negócios
- Teste de nível A1 a C2
- Formulário de pré-matrícula
- Biblioteca digital
- Livraria digital
- Blog educacional
- Integração com WhatsApp
- Consentimento de cookies
- Navegação mobile e desktop
- Rastreamento de campanhas UTM

---

## Estrutura do projeto

```text
doutor-frances/
│
├── public/
│   ├── images/
│   ├── videos/
│   └── _headers
│
├── src/
│   ├── app/
│   │   ├── blog/
│   │   ├── contato/
│   │   ├── cursos/
│   │   ├── loja/
│   │   ├── materiais/
│   │   ├── matricula/
│   │   ├── modalidades/
│   │   ├── professor/
│   │   ├── privacidade/
│   │   ├── termos/
│   │   ├── teste-de-nivel/
│   │   ├── globals.css
│   │   ├── parisienne.css
│   │   ├── mobile-premium.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── analytics/
│   │   ├── books/
│   │   ├── home/
│   │   ├── layout/
│   │   └── seo/
│   │
│   ├── data/
│   └── lib/
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Segurança

A plataforma implementa mecanismos de proteção
no navegador e na infraestrutura de hospedagem.

- HTTPS
- HTTP Strict Transport Security (HSTS)
- Content Security Policy (CSP)
- X-Frame-Options
- X-Content-Type-Options
- Permissions-Policy
- Referrer-Policy
- Consentimento de cookies
- Auditoria de dependências
- Política de privacidade
- Termos de uso

A política CSP está ativa, com permissões específicas
para os recursos necessários ao funcionamento do site.

Essas medidas reduzem riscos, mas não constituem
uma garantia absoluta de segurança.

---

## SEO

- Metadados personalizados
- Sitemap XML
- Robots.txt
- URLs canônicas
- Open Graph
- Dados estruturados JSON-LD
- Schema.org
- Google Search Console
- Rastreamento de campanhas UTM

---

## Desempenho

Resultados do Google PageSpeed Insights,
obtidos em 8 de dezembro de 2026 na página inicial.

| Indicador | Mobile | Desktop |
|---|---:|---:|
| Desempenho | 100/100 | 100/100 |
| Acessibilidade | 96/100 | 96/100 |
| Boas práticas | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Navegação agêntica | 2/2 | 2/2 |

### Auditoria técnica

| Indicador | Resultado |
|---|---:|
| Páginas HTML analisadas | 32 |
| Referências verificadas | 932 |
| Links quebrados detectados | 0 |
| Vulnerabilidades detectadas pelo npm | 0 |
| Erros TypeScript | 0 |
| Erros ESLint | 0 |
| Etapas de geração estática | 33/33 |

Os resultados representam os testes realizados
na data indicada e podem variar com novas versões,
dispositivos e condições de rede.

---

## Instalação local

### Pré-requisitos

- Node.js compatível com Next.js 16
- npm
- Git

### Clonar o repositório

```bash
git clone https://github.com/ebotjasmin/FRANCES-SITE.git

cd FRANCES-SITE/doutor-frances
```

### Instalar dependências

```bash
npm ci
```

### Executar em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

### Verificar a qualidade do código

```bash
npm run lint
npx tsc --noEmit
npm audit
```

### Compilar para produção

```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `out/`.

---

## Deployment

A aplicação está hospedada no Cloudflare Pages,
com integração contínua ao GitHub.

### Configuração

- Framework: Next.js Static Export
- Branch de produção: main
- Diretório do projeto: doutor-frances
- Comando de build: npm run build
- Diretório de saída: out

```mermaid
flowchart LR
    A[Desenvolvimento local] --> B[Git Commit]
    B --> C[GitHub]
    C --> D[Cloudflare Build]
    D --> E[Static Export]
    E --> F[Producao]
```

---

## Roadmap

### Fase 1 — Plataforma institucional

- [x] Desenvolvimento front-end
- [x] Identidade visual premium
- [x] Design responsivo
- [x] Catálogo de cursos
- [x] Teste de nível
- [x] Pré-matrícula
- [x] Biblioteca digital
- [x] Livraria digital
- [x] Blog
- [x] Apresentação dos fundadores
- [x] Integração com Google Analytics
- [x] SEO técnico
- [x] Segurança CSP
- [x] Auditoria técnica
- [x] Publicação em produção
- [ ] Validação final dos eventos comerciais

### Fase 2 — Plataforma educacional full-stack

- [ ] Desenvolvimento de APIs
- [ ] Banco de dados PostgreSQL
- [ ] Autenticação de usuários
- [ ] Área do aluno
- [ ] Área do professor
- [ ] Painel administrativo
- [ ] Gestão de matrículas
- [ ] Gestão financeira
- [ ] Pagamentos online
- [ ] Acompanhamento pedagógico
- [ ] Avaliações e certificados
- [ ] Gestão de materiais didáticos
- [ ] CRM educacional

### Stack prevista para a evolução

- Node.js
- Next.js Route Handlers
- PostgreSQL
- Prisma ORM
- Auth.js
- Cloudflare R2
- REST APIs
- Webhooks
- RBAC

As tecnologias da segunda fase são propostas
para evolução futura e ainda não estão implementadas.

---

## Contato

**Doutor Francês**

- Website: https://doutor-frances.pages.dev/
- WhatsApp: +55 (93) 99978-3017

---

## Direitos autorais

Copyright © 2026 Doutor Francês.

Todos os direitos reservados.

---

<p align="center">
  <strong>DOUTOR FRANCÊS</strong>
  <br>
  École de langue française
  <br><br>
  <em>Le français ouvre des portes.</em>
  <br><br>
  Deux fondateurs, une même passion.
</p>
