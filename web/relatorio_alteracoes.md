# Relatório de Desenvolvimento e Otimização do Projeto Lici

Este documento detalha todas as intervenções estruturais, visuais e lógicas realizadas no projeto para garantir o seu funcionamento fluido, seguro e dinâmico. As alterações foram feitas em duas grandes camadas: **Frontend (React)** e **Backend (Django)**.

---

## 1. Configuração de Comunicação (CORS)
**Objetivo:** Permitir que o Frontend faça pedidos à API do Backend sem ser bloqueado pelos mecanismos de segurança dos navegadores.
- **Pasta/Ficheiro:** `backend/lici_main/settings.py`
- **Motivo:** O React estava no porto `5173` e o Django no `8000`. Sem as definições corretas, a partilha de recursos entre diferentes portas (CORS) é proibida pelo navegador.
- **Alteração:** Instalação e configuração do `corsheaders` nos `INSTALLED_APPS` e `MIDDLEWARE`, permitindo a partilha de recursos (`CORS_ALLOW_ALL_ORIGINS = True`).

---

## 2. Lógica de Autenticação (Login/Registo)
**Objetivo:** Permitir que o utilizador consiga iniciar sessão corretamente utilizando as credenciais criadas durante o registo (focado no número de estudante).
- **Pastas/Ficheiros:** 
  - `backend/accounts/views.py`
  - `frontend/src/pages/login.jsx`
- **Motivo:** O sistema de login antigo dependia do envio de um `username`. No entanto, a base de dados do projeto usava o `studentNumber` como identificador principal, causando falhas consistentes de login.
- **Alteração:** O backend foi reescrito para procurar o utilizador pelo `studentNumber` e validar a `password` corretamente. No frontend, o payload do formulário foi ajustado para enviar as chaves corretas.

---

## 3. Experiência de Utilizador (Interface e Navegação)
**Objetivo:** Resolver bloqueios de ecrã (onde o utilizador não conseguia clicar) e criar um sistema de menus responsivo.
- **Pasta/Ficheiro:** `frontend/src/components/navBar/navBar2.jsx`
- **Motivo:** O site não possuía uma lógica adequada para dispositivos móveis e havia bugs na renderização causados por erros de sintaxe noutros locais, que geravam uma "sobreposição de erro invisível" (o ecrã de bloqueio do Vite).
- **Alteração:** Limpeza de código problemático, resolução de conflitos de renderização, e implementação correta de um menu *dropdown* (`isMobileMenuOpen`) que funciona independentemente da largura do ecrã.

---

## 4. Design Premium (Fundo 3D em Movimento)
**Objetivo:** Elevar o aspeto visual da página inicial de autenticação para um patamar de "Wow factor".
- **Pastas/Ficheiros:** 
  - `frontend/src/pages/login.jsx`
  - `frontend/src/index.css`
- **Motivo:** Pedido direto para a inclusão de um fundo com uma "escola 3D em movimento".
- **Alteração:** Criação e integração de uma imagem 3D imersiva com uma técnica de *Glassmorphism* (fundo translúcido para o formulário). Criação de uma animação CSS personalizada (`@keyframes panZoomBg`) que cria a ilusão de voo de drone ou movimento panorâmico pela escola.

---

## 5. Dinamismo Visual (Animações de Scroll)
**Objetivo:** Tornar a página inteira interativa e orgânica ao movimento do utilizador.
- **Pastas/Ficheiros:** 
  - `frontend/package.json`
  - `frontend/src/App.jsx`
  - `frontend/src/components/...` (Hero, Category, Banner, Products, Tutoria)
- **Motivo:** A apresentação dos dados era demasiado rígida e "plana". O design moderno exige fluidez.
- **Alteração:** Instalação e configuração global da biblioteca `AOS` (Animate On Scroll). Atribuição manual de efeitos de `fade-up`, `zoom-in` e `slide` com *delays* calculados para criar cascatas de animações sempre que os componentes entram na visão do utilizador.

---

## 6. Dinamismo de Dados (Substituição de Mock-Data por APIs Reais)
**Objetivo:** Construir a base para um sistema e-commerce/tutoria real, onde a informação apresentada é gerida por uma base de dados e não por código fixo.
- **Pastas/Ficheiros Backend:** 
  - `backend/api/models.py` (Criação das tabelas `Product` e `TutoriaItem`)
  - `backend/api/serializers.py` (Conversão dos dados para JSON)
  - `backend/api/views.py` (Lógica de entrega dos dados RESTful)
  - `backend/api/urls.py` (Mapeamento das rotas `/api/v1/products/` e `/api/v1/tutoria/`)
  - `backend/seed.py` (Script de injeção de dados de exemplo iniciais na DB)
- **Pastas/Ficheiros Frontend:** 
  - `frontend/src/components/products/products.jsx`
  - `frontend/src/components/tutoria/tutoria.jsx`
- **Motivo:** As listas como `const ProductsData` estavam bloqueadas no código React, obrigando a reescrever o código para adicionar um novo produto.
- **Alteração:** Foi construída toda a arquitetura Model-View-Template do lado do Django. O React foi alterado para utilizar os hooks `useState` e `useEffect` para carregar a informação ao vivo proveniente da porta `8000`.

---
> [!NOTE]
> **Resumo:** A aplicação Lici transformou-se de uma maquete estática, que sofria com falhas de navegação e login, para uma plataforma *Full-Stack* sólida e animada, que agora dispõe de rotas dinâmicas, comunicação ativa entre os servidores e uma interface de utilizador imersiva.
