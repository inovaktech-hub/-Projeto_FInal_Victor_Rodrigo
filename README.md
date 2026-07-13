# Juntô — Front-end Web (Angular 17+)

> **K-TECH STARTUP — PROPRIETARY AND CONFIDENTIAL**
> Copyright (c) 2026 Victor Rodrigo dos Santos Ribeiro / K-Tech. Todos os direitos reservados.
> Código disponibilizado estritamente para avaliação acadêmica (SENAI). Cópia, modificação,
> distribuição ou uso comercial são proibidos sem autorização prévia por escrito.

Conversão completa do protótipo Figma (React/Vite) para **Angular 17+ com Standalone Components**,
control flow moderno (`@if`, `@for`), Signals e Reactive Forms.

## Como rodar

```bash
npm install
npm start
# abre em http://localhost:4200
```

## Arquitetura

- `src/app/core` — serviços (Auth, Catálogo), guards e modelos de domínio
- `src/app/shared` — componentes de UI reutilizáveis (logo, botão, checkbox, headings)
- `src/app/features` — páginas: landing, auth (modal de login) e dashboard (Descobrir)
- `src/styles` — design tokens (CSS variables) e estilos globais

## IMPORTANTE: instalação limpa

Extraia este ZIP em uma **pasta nova e vazia** (não misture com versões anteriores do projeto):

```bash
mkdir juntoo-web && cd juntoo-web
# extraia o zip aqui dentro
npm install
npm start   # http://localhost:4200
```

## Fluxo completo

1. **Landing** (`/`): header com Entrar + Cadastrar-se, carrossel de pratos, seções institucionais
2. **Cadastro/Login**: modal com abas; o check da LGPD é obrigatório para liberar o botão
3. **Descobrir** (`/app/descobrir`): swipe de pratos; tocar no nome do restaurante abre o perfil
4. **Explorar** (`/app/explorar`): grade de todos os parceiros com busca e filtros por tag
5. **Perfil do restaurante** (`/app/restaurante/:id`): capa, cardápio e, em cada prato, os botões
   **Pedir** (pedido pelo app com quantidade) e **Marcar date** (pessoa + horário + tipo)
6. **Matches** (`/app/matches`): conversas com as pessoas dos seus dates; cada nova marcação
   cria um chat novo aqui
7. **Config** (`/app/config`): modo escuro/claro, conta e privacidade (LGPD)
