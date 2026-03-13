Readme · MD
Copiar

# 🛒 E-Commerce Frontend
 
Uma aplicação frontend moderna de e-commerce construída com React, TypeScript e Vite, com suporte a categorias de produtos, vitrine interativa, modal de compra rápida e muito mais.
 
---
 
## 📋 Índice
 
- [Descrição do Projeto](#-descrição-do-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura de Pastas e Arquivos](#-estrutura-de-pastas-e-arquivos)
- [Instalação e Configuração](#-instalação-e-configuração)
- [Uso](#-uso)
- [Contribuição](#-contribuição)
 
---
 
## 📌 Descrição do Projeto
 
Este projeto é um projeto teste de interface para marketplace ou loja virtual. Desenvolvido com foco em organização modular, a aplicação apresenta seções típicas de um e-commerce — como cabeçalho com busca, carrossel hero, listagem de produtos por categoria, banners de parceiros, newsletter e rodapé.

---
 
## 🧰 Tecnologias Utilizadas
 
| Tecnologia | Finalidade |
|---|---|
| [React 18+](https://react.dev/) | Biblioteca principal para construção da UI |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática e maior segurança no desenvolvimento |
| [Vite](https://vitejs.dev/) | Bundler e servidor de desenvolvimento ultrarrápido |
| [SCSS (Sass)](https://sass-lang.com/) | Estilização com variáveis, mixins e modularização de estilos |
| JSON | Fonte de dados local para os produtos (`products.json`) |
| SVG / PNG | Assets visuais para ícones e imagens |
 
---
 
## 📁 Estrutura de Pastas e Arquivos
 
```
├── src/
│   ├── assets/                        # Recursos estáticos
│   │   ├── icons/                     # Ícones SVG/PNG (categorias, ações, redes sociais)
│   │   └── images/                    # Imagens de banner e logotipo
│   │
│   ├── components/                    # Componentes reutilizáveis
│   │   ├── PartnerBanner.tsx          # Card/banner individual de parceiro
│   │   ├── ProductShowcase.tsx        # Card de exibição de produto
│   │   ├── QuickBuyModal.tsx          # Modal de compra rápida
│   │   └── SearchBar.tsx             # Componente de barra de busca
│   │
│   ├── data/
│   │   └── products.json             # Base de dados local dos produtos
│   │
│   ├── layout/                        # Seções de layout da página
│   │   ├── brand-section/            # Seção de marcas em destaque
│   │   ├── categories/               # Navegação por categorias
│   │   ├── footer/                   # Rodapé da aplicação
│   │   ├── header/                   # Cabeçalho com logo, busca e ações
│   │   ├── hero/                     # Banner principal (hero)
│   │   ├── newsletter/               # Seção de cadastro em newsletter
│   │   ├── partners-banner-section/  # Seção de banners de parceiros
│   │   ├── products/                 # Seção de listagem de produtos
│   │   └── index.tsx                 # Exportações centralizadas do layout
│   │
│   ├── styles/                        # Estilos globais e utilitários
│   │   ├── components/               # Estilos específicos de componentes
│   │   │   ├── modal.scss
│   │   │   ├── product-showcase.scss
│   │   │   └── searchbar.scss
│   │   ├── globals/                  # Estilos base aplicados globalmente
│   │   │   ├── base.scss
│   │   │   ├── reset.scss
│   │   │   └── typography.scss
│   │   ├── mixins/                   # Mixins SCSS reutilizáveis
│   │   │   ├── arrow.scss
│   │   │   └── flex.scss
│   │   ├── variables/
│   │   │   └── colors.scss           # Paleta de cores centralizada
│   │   └── main.scss                 # Arquivo de entrada dos estilos
│   │
│   ├── App.tsx                        # Componente raiz da aplicação
│   └── main.tsx                       # Ponto de entrada do React (ReactDOM.render)
│
├── index.html                         # Template HTML principal
├── vite.config.ts                     # Configuração do Vite
├── tsconfig.json                      # Configuração base do TypeScript
├── tsconfig.app.json                  # Configuração TypeScript para o app
├── tsconfig.node.json                 # Configuração TypeScript para Node (Vite config)
├── package.json                       # Dependências e scripts do projeto
├── package-lock.json                  # Lock file de dependências
└── .gitignore                         # Arquivos ignorados pelo Git
```
 
---
 
## 🚀 Instalação e Configuração
 
### Pré-requisitos
 
Certifique-se de ter instalado em sua máquina:
 
- [Node.js](https://nodejs.org/) — versão **18** ou superior
- [npm](https://www.npmjs.com/) (incluso com o Node.js) ou [yarn](https://yarnpkg.com/)
 
Verifique as versões com:
 
```bash
node -v
npm -v
```
 
---
 
### Passo a Passo
 
**1. Clone o repositório**
 
```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio
```
 
**2. Instale as dependências**
 
```bash
npm install
```

**3. Inicie o servidor de desenvolvimento**
 
```bash
npm run dev
```
 
A aplicação estará disponível em: **http://localhost:5173**
 
---
 
### Scripts Disponíveis
 
| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com hot reload |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza o build de produção localmente |
 
---
 
### Build para Produção
 
```bash
npm run build
```
 
Os arquivos otimizados serão gerados na pasta `dist/`. Para visualizar localmente:
 
```bash
npm run preview
```
 
---
 
## 📖 Uso
 
Após iniciar o servidor com `npm run dev`, a aplicação exibirá:
 
1. **Header** — Logo, barra de busca, ícones de usuário e carrinho
2. **Categorias** — Ícones clicáveis para navegação por segmento (Moda, Tecnologia, Saúde, etc.)
3. **Hero** — Banner promocional em destaque
4. **Produtos** — Grade de produtos com preço e botão de compra rápida
5. **Banners de Parceiros** — Seção de marcas parceiras
6. **Seção de Marcas** — Destaques editoriais de marcas
7. **Newsletter** — Formulário para captura de e-mail
8. **Footer** — Links, informações e redes sociais
 
 
### Compra Rápida
 
Ao clicar em um produto na vitrine, o `QuickBuyModal` é aberto, permitindo adicionar o item ao carrinho sem sair da página.
 
---
 
## 🤝 Contribuição
 
Contribuições são bem-vindas! Siga os passos abaixo:
 
1. **Fork** este repositório
2. Crie uma branch para sua feature:
   ```bash
   git checkout -b feature/minha-feature
   ```
3. Faça seus commits com mensagens claras:
   ```bash
   git commit -m "feat: adiciona filtro por preço na listagem"
   ```
4. Envie para o seu fork:
   ```bash
   git push origin feature/minha-feature
   ```
5. Abra um **Pull Request** descrevendo as mudanças
 
### Boas Práticas
 
- Novos estilos globais devem entrar em `src/styles/globals/`
- Componentes reutilizáveis pertencem a `src/components/`
- Seções de página pertencem a `src/layout/`
 
---
