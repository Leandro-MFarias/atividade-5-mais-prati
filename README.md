# 🎬 Atividade 5 - Mais Prati

Aplicação desenvolvida em **React** que consome a **API do TMDB** para permitir que usuários busquem filmes, visualizem detalhes e montem uma lista de favoritos.  
O projeto foi criado como atividade prática, aplicando conceitos de **React Router, React Query, Context API, TailwindCSS e LocalStorage**.

---

## 🚀 Funcionalidades

- **Home (Filmes mais bem avaliados)**  
  - Lista dos filmes mais bem avaliados do TMDB.  
  - Paginação com *prefetch* das próximas páginas para navegação mais rápida.  
  - Cada filme pode ser clicado para acessar a página de detalhes.

- **Busca de Filmes**  
  - Ao clicar em "Pesquisar", abre um modal com campo de busca.  
  - Exibe os filmes encontrados e permite acessar a página de detalhes.

- **Página de Detalhes**  
  - Exibe informações completas do filme: título, sinopse, avaliação, elenco e diretor.  
  - Botão para **adicionar ou remover da lista de favoritos**.

- **Favoritos**  
  - Página exclusiva que exibe os filmes salvos pelo usuário.  
  - Possibilidade de remover filmes da lista.  
  - Dados persistidos no **LocalStorage**.

- **Feedback ao Usuário**  
  - Indicadores de **loading** durante as requisições.  
  - Tratamento de erros com mensagens amigáveis.

---

## 🛠️ Tecnologias Utilizadas

- [React](https://reactjs.org/)  
- [TailwindCSS](https://tailwindcss.com/)  
- [React Router](https://reactrouter.com/)  
- [React Query](https://tanstack.com/query)  
- [Context API](https://react.dev/reference/react/useContext)  
- [API TMDB](https://developer.themoviedb.org/)  
- LocalStorage  

---

## 📂 Estrutura Geral

- `src/pages` → Páginas principais (Home, Detalhes, Favoritos)  
- `src/components` → Componentes reutilizáveis (Modal, Card de Filme etc.)  
- `src/context` → Context API para gerenciamento global de estado (favoritos)  
- `src/services` → Configuração da API e hooks de fetch com React Query  

---

## ▶️ Como Rodar o Projeto

### 1. Clone o repositório
```bash
git clone https://github.com/Leandro-MFarias/atividade-5-mais-prati.git