# Funcionalidade de Pesquisa (Search Bar)

Este plano descreve como vamos tornar a barra de pesquisa funcional, conectando o componente React (`NavBar2`) diretamente à base de dados do Django para pesquisar produtos em tempo real.

## User Review Required

> [!IMPORTANT]
> A pesquisa vai mostrar os resultados num *dropdown* (caixa flutuante) imediatamente abaixo da barra de pesquisa enquanto o utilizador escreve (como na Amazon ou Google), sem necessidade de mudar de página. Concorda com esta abordagem? 

## Proposed Changes

### Backend (Django API)

Para permitir pesquisas na API, vamos adicionar a capacidade de filtragem aos *endpoints* atuais.

#### [MODIFY] `backend/api/views.py`
- Adicionar a classe `SearchFilter` do `rest_framework.filters`.
- Configurar o `ProductViewSet` para suportar `filter_backends = [filters.SearchFilter]`.
- Definir os `search_fields = ['title', 'subtitle', 'author']`, permitindo pesquisar por qualquer um destes atributos.

### Frontend (React)

Vamos alterar a lógica visual e de estado da barra de pesquisa para reagir ao texto inserido.

#### [MODIFY] `frontend/src/components/navBar/navBar2.jsx`
- Criar os estados `searchQuery` e `searchResults` utilizando o hook `useState`.
- Adicionar um `useEffect` que dispara o `fetch` para `http://127.0.0.1:8000/api/v1/products/?search=...` sempre que o texto for alterado.
- Injetar o texto no `input` de pesquisa atual (`<input value={searchQuery} onChange={...} ... />`).
- Construir uma lista de resultados (dropdown) que aparece dinamicamente abaixo do campo de pesquisa se houver resultados. Cada item da lista apresentará o nome do produto e o preço.

## Verification Plan

### Manual Verification
- Clicar na lupa da barra de pesquisa para a expandir.
- Escrever "Compu" (de Computador).
- Confirmar se surge automaticamente o painel flutuante por baixo com o(s) produto(s) encontrado(s) na base de dados.
- Confirmar se o painel desaparece ao apagar o texto.
