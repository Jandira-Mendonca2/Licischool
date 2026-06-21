# Site Dinâmico Implementado!

Excelente escolha! Concluí as duas fases de implementação para tornar o seu site "Lici" vibrante a nível visual e dinâmico a nível de dados.

## O que foi feito?

### 1. Dinamismo Visual (Animações AOS)
O site agora tem um aspeto premium e fluído graças à biblioteca `AOS` (Animate On Scroll).
- **Hero & Banners:** Os textos deslizam e surgem com efeito de `fade-up` e `zoom-in`. As imagens destacam-se quando faz *scroll*.
- **Categorias & Tutoriais:** Os blocos de conteúdo entram de forma faseada (com *delay*) criando uma cascata visual que capta imediatamente a atenção do utilizador.
- **Produtos:** Cada cartão de produto surge suavemente de baixo para cima, reforçando a estética de *e-commerce* premium.

### 2. Dinamismo de Dados (Django API Integrada)
Eliminei a dependência de listas estáticas (`const Data = [...]`) inseridas diretamente no código React. Agora, o Frontend consome dados fornecidos pelo Django Backend!
- **Modelos Django:** Foram criados os modelos `Product` e `TutoriaItem` em `backend/api/models.py`.
- **Serializers e Views:** Implementadas as APIs REST em `backend/api/serializers.py` e `backend/api/views.py`.
- **Rotas:** Os endpoints `/api/v1/products/` e `/api/v1/tutoria/` foram ativados com o `DefaultRouter`.
- **Seed de Dados:** Criei e executei um script em Python que populou a base de dados SQLite com dados iniciais de Produtos e Tutores.
- **Frontend Fetches:** Atualizei o `Products.jsx` e o `Tutoria.jsx` para usarem o hook `useEffect` e fazerem os pedidos HTTP, mapeando os dados vindos do backend para os componentes visuais.

### 3. Funcionalidade de Pesquisa (Search Bar)
A barra de pesquisa no menu principal deixou de ser um mero enfeite e agora está totalmente funcional e ligada à base de dados!
- **Backend:** Adicionada a classe `SearchFilter` do Django Rest Framework ao `ProductViewSet`, permitindo a pesquisa flexível através dos campos `title`, `subtitle` e `author` do produto.
- **Frontend (Dropdown em Tempo Real):** No `navBar2.jsx`, implementei uma rotina que escuta o que o utilizador escreve e faz pedidos à API. Sempre que houver correspondências, surge imediatamente um painel elegante por baixo da barra (dropdown) com a lista dos produtos e respetivos preços, proporcionando uma experiência de e-commerce rápida e moderna.

## Próximos Passos (Validação)

> [!TIP]
> **Teste o resultado!** 
> 1. Abra a sua página e clique na lupa na barra de pesquisa (canto superior direito).
> 2. Escreva "Compu" (de Computador) ou "Tele" (de Telemóvel).
> 3. Observe o painel flutuante com os resultados vindos diretamente do Django.
> Se desejar adicionar mais produtos via Django Admin, eles ficarão automaticamente disponíveis para pesquisa!
