# 🏦 Loja de Penhores UI

Este projeto é um protótipo de interface de e-commerce focado em **colecionáveis e raridades**, implementado em **quatro variações de estilização**:

1. **CSS Global**  
2. **CSS Modules**  
3. **Tailwind CSS**  
4. **Styled-components**

---

## ✨ Funcionalidades

- **Navbar fixa** com:
  - Logo “Loja de Penhores”
  - Toggle de tema (claro/escuro) com persistência
  - Badge do carrinho de compras

- **Grid responsivo de produtos**
  - ≤480px: 1 coluna  
  - 481–768px: 2 colunas  
  - 769–1024px: 3 colunas  
  - ≥1025px: 4 colunas  

- **Cards de produto**
  - Imagem (lazy loading)  
  - Título com truncamento em 2 linhas  
  - Preço formatado  
  - Avaliação (★)  
  - Tag (“Raro”, “Vintage”, “Coleção”, etc.)  
  - Botão “Adicionar” com variantes (solid, outline, ghost)

- **Carrinho funcional**
  - Incremento de itens ao clicar em **Adicionar**  
  - Badge na navbar reflete total de itens  
  - Clique no carrinho abre **drawer acessível**  
  - ESC ou botão fechar para sair  
  - Lista de itens, quantidade e total  
  - Botão **Finalizar** (desabilitado se vazio)

- **Dark mode** aplicado em cores, sombras e bordas  
- **Acessibilidade**:
  - Navegação por teclado  
  - `aria-*` semânticos  
  - Contraste ≥ 4.5:1  

- **Skeleton loader** com simulação de atraso e sem layout shift  
- **Transições suaves** (150–250ms)

---

## 🗂 Estrutura de Pastas

ui-multi-styles/
├─ 01-css-global/
├─ 02-css-modules/
├─ 03-tailwind/
└─ 04-styled-components/

yaml
Copiar código

Cada pasta contém uma aplicação independente.

---

## 🚀 Como rodar

Escolha uma versão (exemplo: **Tailwind**):

```bash
cd 03-tailwind
npm install
npm run dev
Abra no navegador: http://localhost:5173

⚠️ Caso use Tailwind, recomendo travar a versão 3 para compatibilidade:

bash
Copiar código
npm install -D tailwindcss@3.4.10 postcss@^8 autoprefixer@^10
Repita o mesmo processo em 01-css-global, 02-css-modules ou 04-styled-components.

🖼 Produtos
Os produtos simulados são:

Moeda Imperial 1889 – Ouro 22k

Relógio de Bolso Suíço 1905

Quadrinho Edição #1 – Super Aventuras

Vinil Raro Jazz 1962

Caneta-Tinteiro Montblanc Vintage

Câmera Analógica Leica M3

As imagens já estão embutidas no código (Base64) para rodar em qualquer ambiente sem dependência de arquivos externos.
