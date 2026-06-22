# Documentação do Backend — LiciSchool

## Índice

1. [Arquitetura Geral](#1-arquitetura-geral)
2. [Modelos de Dados (Models)](#2-modelos-de-dados-models)
   - 2.1 [accounts — School](#21-accounts--school)
   - 2.2 [accounts — CustomUser](#22-accounts--customuser)
   - 2.3 [accounts — Categoria](#23-accounts--categoria)
   - 2.4 [accounts — Tag](#24-accounts--tag)
   - 2.5 [accounts — Localizacao](#25-accounts--localizacao)
   - 2.6 [accounts — Publicacao](#26-accounts--publicacao)
   - 2.7 [accounts — Explicacao (herda Publicacao)](#27-accounts--explicacao)
   - 2.8 [accounts — Venda (herda Publicacao)](#28-accounts--venda)
   - 2.9 [accounts — Aluguel (herda Publicacao)](#29-accounts--aluguel)
   - 2.10 [accounts — OTP](#210-accounts--otp)
   - 2.11 [accounts — Activity](#211-accounts--activity)
   - 2.12 [api — Product](#212-api--product)
   - 2.13 [api — TutoriaItem](#213-api--tutoriaitem)
   - 2.14 [api — Inquerito](#214-api--inquerito)
   - 2.15 [api — Competition](#215-api--competition)
   - 2.16 [api — Winner](#216-api--winner)
   - 2.17 [api — Resumo](#217-api--resumo)
   - 2.18 [api — LostFoundItem](#218-api--lostfounditem)
   - 2.19 [api — Monografia](#219-api--monografia)
   - 2.20 [api — Tutor](#220-api--tutor)
3. [Serializers](#3-serializers)
4. [Views (Controladores)](#4-views-controladores)
5. [Endpoints da API](#5-endpoints-da-api)
6. [Fluxo de Dados](#6-fluxo-de-dados)

---

## 1. Arquitetura Geral

O backend é construído com **Django 6.0** + **Django REST Framework (DRF)**.

```
[PostgreSQL] ←→ [Django ORM / Models] ←→ [DRF Serializers] ←→ [DRF Views] ←→ [URL Router] ←→ [JSON API]
                                                                                        ↓
                                                                              [React Frontend]
```

- **Base de dados:** PostgreSQL (`liciSchool`)
- **Autenticação:** JWT (SimpleJWT) com verificação OTP
- **Dois apps Django:** `accounts` (utilizadores, publicações) e `api` (conteúdo geral)

---

## 2. Modelos de Dados (Models)

### 2.1 `accounts` — School

Ficheiro: `accounts/models.py`

| Campo   | Tipo               | Restrições       | Descrição                |
|---------|--------------------|----------------|--------------------------|
| `id`    | AutoField (PK)     | Automático      | Identificador único       |
| `nome`  | CharField(100)     | —               | Nome da escola/instituição |

> O `nome` **não** tem `unique=True` na base de dados. A função `resolve_school_name()` evita duplicados ao nível da aplicação (faz lookup antes de criar).

---

### 2.2 `accounts` — CustomUser

Ficheiro: `accounts/models.py`

Herda de `AbstractUser`.

| Campo            | Tipo                | Restrições                           | Descrição                                 |
|------------------|---------------------|--------------------------------------|-------------------------------------------|
| `id`             | AutoField (PK)      | Automático                           | Identificador único                        |
| `password`       | CharField           | Obrigatório                          | Hash da password                          |
| `last_login`     | DateTime            | —                                    | Último login                              |
| `is_superuser`   | Boolean             | —                                    | Permissões de superuser                    |
| `username`       | CharField(150)      | **unique=False**                     | Nome do utilizador (pode ter duplicados)  |
| `first_name`     | CharField(150)      | —                                    | Primeiro nome (herdado)                    |
| `last_name`      | CharField(150)      | —                                    | Último nome (herdado)                      |
| `email`          | EmailField          | **unique=True**                      | Email (usado como USERNAME_FIELD)          |
| `is_staff`       | Boolean             | —                                    | Acesso ao admin Django                     |
| `is_active`      | Boolean             | —                                    | Conta ativa                                |
| `date_joined`    | DateTime            | Automático                           | Data de registo                            |
| `role`           | CharField(20)       | Choices: admin/student/teacher/tutor | Tipo de utilizador                         |
| `studentNumber`  | CharField(6)        | —                                    | Nº de estudante (6 dígitos)                |
| `workerNumber`   | CharField(8)        | unique=True                          | Nº de funcionário (PrXXXXXX ou AdXXXXXX)   |
| `telefone`       | CharField(20)       | —                                    | Contacto telefónico                        |
| `school`         | FK → School         | SET_NULL, nullable                   | Escola do utilizador                       |
| `curso`          | CharField(100)      | —                                    | Curso frequentado                          |
| `foto_perfil`    | ImageField          | —                                    | Foto de perfil                             |
| `descricao`      | CharField(100)      | —                                    | Descrição/sobre                            |
| `anoTutoria`     | PositiveInteger     | —                                    | Ano de tutoria                             |
| `is_tutor`       | Boolean             | default=False                        | É tutor?                                   |
| `is_deleted`     | Boolean             | default=False                        | Soft delete                                |
| `deleted_at`     | DateTime            | nullable                             | Data de soft delete                        |

**Configuração especial:**
```python
USERNAME_FIELD = "email"       # Login usa email em vez de username
REQUIRED_FIELDS = ["username"] # username é obrigatório no registo
```

**Constraints:**
```python
UniqueConstraint(fields=["studentNumber", "school"], name="student_number_por_escola")
```
> Permite o mesmo número de estudante em escolas diferentes, mas não na mesma escola.

**Validação (`clean()`):**
- `role == "student"`: studentNumber obrigatório, formato 6 dígitos
- `role == "teacher"`: workerNumber obrigatório, formato `PrXXXXXX`
- `role == "admin"`: workerNumber obrigatório, formato `AdXXXXXX`

---

### 2.3 `accounts` — Categoria

Ficheiro: `accounts/models.py`

| Campo         | Tipo             | Restrições       | Descrição                |
|---------------|------------------|------------------|--------------------------|
| `id`          | AutoField (PK)   | Automático       | Identificador único       |
| `name`        | CharField(100)   | **unique=True**  | Nome da categoria         |
| `description` | TextField        | nullable         | Descrição opcional        |
| `created_at`  | DateTime         | Automático       | Data de criação           |

**Categorias padrão (criadas por `ensure_default_categories()`):**
Tecnologia, Livros, Material Escolar, Académico, Competições, Tutoria, Perdidos e Achados, Inquéritos, Outros

---

### 2.4 `accounts` — Tag

Ficheiro: `accounts/models.py`

| Campo  | Tipo            | Restrições       | Descrição          |
|--------|-----------------|------------------|--------------------|
| `id`   | AutoField (PK)  | Automático       | Identificador único |
| `name` | CharField(50)   | **unique=True**  | Nome da tag        |

**Meta:** `ordering = ["name"]` (ordenado alfabeticamente)

---

### 2.5 `accounts` — Localizacao

Ficheiro: `accounts/models.py`

| Campo       | Tipo           | Restrições | Descrição                      |
|-------------|----------------|------------|--------------------------------|
| `id`        | AutoField (PK) | Automático | Identificador único             |
| `provincia` | CharField(100) | —          | Província                       |
| `municipio` | CharField(100) | —          | Município                       |
| `endereco`  | CharField(255) | —          | Endereço completo               |
| `latitude`  | Decimal(9,6)   | nullable   | Coordenada latitude             |
| `longitude` | Decimal(9,6)   | nullable   | Coordenada longitude            |

---

### 2.6 `accounts` — Publicacao (classe base)

Ficheiro: `accounts/models.py`

Classe base para Venda, Aluguel e Explicacao (herança multitable).

| Campo         | Tipo                   | Restrições                | Descrição                    |
|---------------|------------------------|---------------------------|------------------------------|
| `id`          | AutoField (PK)         | Automático                | Identificador único           |
| `titulo`      | CharField(500)         | —                         | Título da publicação          |
| `imagem`      | ImageField             | nullable                  | Imagem da publicação          |
| `descricao`   | TextField              | nullable                  | Descrição detalhada           |
| `categoria`   | FK → Categoria         | SET_NULL, nullable        | Categoria                     |
| `tags`        | ManyToMany → Tag       | —                         | Tags associadas               |
| `utilizador`  | FK → CustomUser        | CASCADE (obrigatório)     | Autor/criador                 |
| `created_at`  | DateTime               | Automático (auto_now_add) | Data de criação               |
| `updated_at`  | DateTime               | Automático (auto_now)     | Data de última atualização    |
| `published`   | Boolean                | default=True              | Publicado ou rascunho         |
| `is_deleted`  | Boolean                | default=False             | Soft delete                   |
| `deleted_at`  | DateTime               | nullable                  | Data de soft delete           |

---

### 2.7 `accounts` — Explicacao (herda Publicacao)

Ficheiro: `accounts/models.py`

| Campo         | Tipo                   | Restrições     | Descrição                  |
|---------------|------------------------|----------------|----------------------------|
| `publicacao_ptr` | OneToOne → Publicacao | PK automático  | Herda todos os campos de Publicacao |
| `disciplina`  | CharField(100)         | —              | Disciplina lecionada        |
| `explicador`  | CharField(100)         | —              | Nome do explicador          |
| `horario`     | CharField(100)         | —              | Horário das aulas           |
| `vagas`       | IntegerField           | —              | Nº de vagas disponíveis     |
| `nivel`       | CharField(50)          | —              | Nível curricular            |
| `localizacao` | FK → Localizacao       | SET_NULL       | Local das aulas             |

---

### 2.8 `accounts` — Venda (herda Publicacao)

Ficheiro: `accounts/models.py`

| Campo            | Tipo                   | Restrições     | Descrição                    |
|------------------|------------------------|----------------|------------------------------|
| `publicacao_ptr` | OneToOne → Publicacao  | PK automático  | Herda todos os campos de Publicacao |
| `nome_produto`   | CharField(200)         | —              | Nome do produto              |
| `preco`          | Decimal(10,2)          | —              | Preço em Kz                  |
| `local_venda`    | FK → Localizacao       | SET_NULL       | Local da venda               |
| `possui_entrega` | Boolean                | default=False  | Oferece entrega?             |
| `contacto`       | CharField(30)          | —              | Contacto do vendedor         |
| `status`         | CharField(30)          | default="Disponível" | Disponível/Esgotado    |

---

### 2.9 `accounts` — Aluguel (herda Publicacao)

Ficheiro: `accounts/models.py`

| Campo             | Tipo                   | Restrições     | Descrição                    |
|-------------------|------------------------|----------------|------------------------------|
| `publicacao_ptr`  | OneToOne → Publicacao  | PK automático  | Herda todos os campos de Publicacao |
| `nome_produto`    | CharField(200)         | —              | Nome do produto              |
| `preco_dia`       | Decimal(10,2)          | —              | Preço por dia em Kz          |
| `local_aluguel`   | FK → Localizacao       | SET_NULL       | Local do aluguel             |
| `possui_entrega`  | Boolean                | default=False  | Oferece entrega?             |
| `contacto`        | CharField(30)          | —              | Contacto                     |
| `disponivel`      | Boolean                | default=True   | Disponível para aluguel?     |

---

### 2.10 `accounts` — OTP

Ficheiro: `accounts/models.py`

| Campo        | Tipo             | Restrições              | Descrição                     |
|--------------|------------------|-------------------------|-------------------------------|
| `id`         | AutoField (PK)   | Automático              | Identificador único            |
| `user`       | FK → CustomUser  | CASCADE                 | Utilizador associado           |
| `code`       | CharField(6)     | —                       | Código OTP                     |
| `created_at` | DateTime         | Automático              | Data de criação                |
| `expires_at` | DateTime         | —                       | Data de expiração (5 min)     |
| `is_used`    | Boolean          | default=False           | Já foi usado?                  |

**Métodos:**
- `is_valid()`: `not is_used and now < expires_at`
- `create_otp(user, code)`: Cria OTP com expiração de 5 minutos

---

### 2.11 `accounts` — Activity

Ficheiro: `accounts/models.py`

| Campo        | Tipo             | Restrições | Descrição                |
|--------------|------------------|------------|--------------------------|
| `id`         | AutoField (PK)   | Automático | Identificador único       |
| `action`     | CharField(255)   | —          | Descrição da atividade    |
| `created_at` | DateTime         | Automático | Data de criação           |

> Usado para o feed de atividades do dashboard. Atividades são criadas via `log_activity()` nos eventos: registo, exclusão e restauro de utilizadores.

---

### 2.12 `api` — Product

Ficheiro: `api/models.py`

| Campo       | Tipo             | Restrições  | Descrição                        |
|-------------|------------------|-------------|----------------------------------|
| `id`        | AutoField (PK)   | Automático  | Identificador único               |
| `title`     | CharField(200)   | —           | Título do produto                 |
| `subtitle`  | CharField(200)   | —           | Subtítulo/descrição curta         |
| `author`    | CharField(100)   | —           | Autor/vendedor                    |
| `price`     | Decimal(10,2)    | —           | Preço                             |
| `image_url` | ImageField       | nullable    | Imagem do produto                 |
| `aos_delay` | CharField(10)    | default="0" | Delay para animação AOS           |
| `status`    | CharField(25)    | default="Disponível" | Estado do produto       |
| `created_at`| DateTime         | Automático  | Data de criação                   |

> **Nota:** Este modelo é usado apenas na Landing Page (seção de produtos em destaque). O modelo principal de venda é `accounts.Venda`.

---

### 2.13 `api` — TutoriaItem

Ficheiro: `api/models.py`

| Campo       | Tipo             | Restrições | Descrição                |
|-------------|------------------|------------|--------------------------|
| `id`        | AutoField (PK)   | Automático | Identificador único       |
| `title`     | CharField(200)   | —          | Título do item            |
| `subtitle`  | TextField        | —          | Subtítulo/descrição       |
| `published` | CharField(100)   | —          | Data/publicação           |
| `image_url` | ImageField       | nullable   | Imagem                    |
| `created_at`| DateTime         | Automático | Data de criação           |

> Usado na Landing Page (cards de Tutores, Monografia, Finalistas).

---

### 2.14 `api` — Inquerito

Ficheiro: `api/models.py`

| Campo         | Tipo                   | Restrições  | Descrição                    |
|---------------|------------------------|-------------|------------------------------|
| `id`          | AutoField (PK)         | Automático  | Identificador único           |
| `question`    | CharField(300)         | —           | Pergunta do inquérito        |
| `description` | TextField              | nullable    | Descrição/contexto            |
| `imagem`      | ImageField             | nullable    | Imagem ilustrativa            |
| `categoria`   | FK → accounts.Categoria| SET_NULL    | Categoria                     |
| `tags`        | ManyToMany → Tag       | —           | Tags                          |
| `published`   | Boolean                | default=True| Publicado?                    |
| `is_deleted`  | Boolean                | default=False| Soft delete                   |
| `deleted_at`  | DateTime               | nullable    | Data de soft delete           |
| `option1`     | CharField(150)         | —           | Opção de voto 1               |
| `option2`     | CharField(150)         | —           | Opção de voto 2               |
| `option3`     | CharField(150)         | nullable    | Opção de voto 3 (opcional)    |
| `option4`     | CharField(150)         | nullable    | Opção de voto 4 (opcional)    |
| `votes1`      | IntegerField           | default=0   | Votos na opção 1              |
| `votes2`      | IntegerField           | default=0   | Votos na opção 2              |
| `votes3`      | IntegerField           | default=0   | Votos na opção 3              |
| `votes4`      | IntegerField           | default=0   | Votos na opção 4              |
| `created_at`  | DateTime               | Automático  | Data de criação               |

**Ação especial:** `POST /api/v1/inqueritos/{id}/vote/` — incrementa o contador da opção selecionada.

---

### 2.15 `api` — Competition

Ficheiro: `api/models.py`

| Campo         | Tipo                   | Restrições  | Descrição                    |
|---------------|------------------------|-------------|------------------------------|
| `id`          | AutoField (PK)         | Automático  | Identificador único           |
| `title`       | CharField(200)         | —           | Título da competição          |
| `descricao`   | TextField              | nullable    | Descrição                     |
| `imagem`      | ImageField             | nullable    | Imagem                        |
| `categoria`   | FK → accounts.Categoria| SET_NULL    | Categoria                     |
| `tags`        | ManyToMany → Tag       | —           | Tags                          |
| `published`   | Boolean                | default=True| Publicado?                    |
| `is_deleted`  | Boolean                | default=False| Soft delete                   |
| `deleted_at`  | DateTime               | nullable    | Data de soft delete           |
| `dias`        | CharField(100)         | —           | Dias/Data do evento           |
| `horario`     | CharField(100)         | —           | Horário                       |
| `publico`     | CharField(150)         | —           | Público-alvo                  |
| `tema`        | CharField(200)         | —           | Tema                          |
| `requisitos`  | TextField              | —           | Requisitos para participar    |
| `turma`       | CharField(100)         | nullable    | Turma específica              |
| `disciplina`  | CharField(150)         | nullable    | Disciplina                    |
| `curso`       | CharField(150)         | nullable    | Curso                         |
| `premio`      | CharField(100)         | —           | Prémio                        |
| `created_at`  | DateTime               | Automático  | Data de criação               |

---

### 2.16 `api` — Winner

Ficheiro: `api/models.py`

| Campo         | Tipo             | Restrições | Descrição                |
|---------------|------------------|------------|--------------------------|
| `id`          | AutoField (PK)   | Automático | Identificador único       |
| `nome`        | CharField(200)   | —          | Nome do vencedor          |
| `competencia` | CharField(200)   | —          | Competição vencida        |
| `ano`         | CharField(10)    | —          | Ano da vitória            |
| `premio`      | CharField(100)   | —          | Prémio ganho              |
| `created_at`  | DateTime         | Automático | Data de criação           |

---

### 2.17 `api` — Resumo

Ficheiro: `api/models.py`

| Campo           | Tipo           | Restrições | Descrição                    |
|-----------------|----------------|------------|------------------------------|
| `id`            | AutoField (PK) | Automático | Identificador único           |
| `titulo`        | CharField(200) | —           | Título do resumo              |
| `disciplina`    | CharField(200) | —           | Disciplina                    |
| `autor`         | CharField(200) | —           | Autor do resumo               |
| `anoLectivo`    | CharField(20)  | —           | Ano letivo                    |
| `anoCurricular` | CharField(50)  | —           | Ano curricular (1º, 2º, ...)  |
| `tipo`          | CharField(50)  | —           | Professor ou Estudante        |
| `file_url`      | FileField      | nullable    | Ficheiro do resumo (PDF, etc) |
| `created_at`    | DateTime       | Automático  | Data de criação               |

---

### 2.18 `api` — LostFoundItem

Ficheiro: `api/models.py`

| Campo       | Tipo                   | Restrições    | Descrição                |
|-------------|------------------------|---------------|--------------------------|
| `id`        | AutoField (PK)         | Automático    | Identificador único       |
| `type`      | CharField(15)          | Choices: perdido/achado | Tipo          |
| `titulo`    | CharField(200)         | —             | Título do item            |
| `descricao` | TextField              | —             | Descrição detalhada       |
| `categoria` | FK → accounts.Categoria| SET_NULL      | Categoria                 |
| `tags`      | ManyToMany → Tag       | —             | Tags                      |
| `published` | Boolean                | default=True  | Publicado?                |
| `is_deleted`| Boolean                | default=False | Soft delete               |
| `deleted_at`| DateTime               | nullable      | Data de soft delete       |
| `local`     | CharField(200)         | —             | Local onde foi perdido/encontrado |
| `data`      | CharField(100)         | —             | Data do ocorrido          |
| `contacto`  | CharField(50)          | —             | Contacto                  |
| `recompensa`| CharField(100)         | nullable      | Recompensa oferecida      |
| `devolucao` | CharField(100)         | nullable      | Local/forma de devolução  |
| `onde`      | CharField(200)         | —             | Onde está guardado        |
| `imagem`    | ImageField             | nullable      | Imagem do item            |
| `created_at`| DateTime               | Automático    | Data de criação           |

---

### 2.19 `api` — Monografia

Ficheiro: `api/models.py`

| Campo       | Tipo                   | Restrições  | Descrição                |
|-------------|------------------------|-------------|--------------------------|
| `id`        | AutoField (PK)         | Automático  | Identificador único       |
| `titulo`    | CharField(300)         | —           | Título da monografia      |
| `descricao` | TextField              | nullable    | Resumo/descrição          |
| `imagem`    | ImageField             | nullable    | Capa da monografia        |
| `categoria` | FK → accounts.Categoria| SET_NULL    | Categoria                 |
| `tags`      | ManyToMany → Tag       | —           | Tags                      |
| `published` | Boolean                | default=True| Publicado?                |
| `is_deleted`| Boolean                | default=False| Soft delete               |
| `deleted_at`| DateTime               | nullable    | Data de soft delete       |
| `autor`     | CharField(200)         | —           | Autor                     |
| `nota`      | IntegerField           | —           | Nota/classificação        |
| `area`      | CharField(150)         | —           | Área de estudo            |
| `file_url`  | FileField              | nullable    | Ficheiro PDF da monografia|
| `created_at`| DateTime               | Automático  | Data de criação           |

---

### 2.20 `api` — Tutor

Ficheiro: `api/models.py`

| Campo       | Tipo             | Restrições | Descrição                |
|-------------|------------------|------------|--------------------------|
| `id`        | AutoField (PK)   | Automático | Identificador único       |
| `nome`      | CharField(200)   | —          | Nome do tutor             |
| `area`      | CharField(150)   | —          | Área de especialidade     |
| `alunos`    | IntegerField     | default=0  | Nº de alunos orientados   |
| `created_at`| DateTime         | Automático | Data de criação           |

---

## 3. Serializers

### Funções auxiliares (`accounts/serializers.py`)

| Função                | Descrição                                                                 |
|-----------------------|---------------------------------------------------------------------------|
| `ensure_default_categories()` | Cria as 9 categorias padrão se não existirem                        |
| `resolve_category(value)`    | Aceita ID, nome ou objeto Categoria; retorna instância ou cria nova |
| `resolve_tags(value)`        | Aceita string (separada por vírgula) ou lista; retorna lista de Tags |
| `resolve_school_name(value)` | Aceita nome; retorna School existente ou cria nova                   |
| `build_simple_location(text)` | Cria Localizacao com endereço a partir de texto simples            |

### Principais Serializers

| Serializer                | Modelo            | Campos especiais                              |
|---------------------------|-------------------|-----------------------------------------------|
| `SchoolSerializer`        | School            | id, nome                                      |
| `UserSerializer`          | CustomUser        | password (write-only), school (write-only nome), school_nome (read-only), remove_foto_perfil |
| `CategoriaSerializer`     | Categoria         | id, name, description, created_at             |
| `PublicationSerializer`   | Publicacao        | autor (username), categoria_nome, tipo (class name), tag_names |
| `VendaSerializer`         | Venda             | categoria (write-only), tags (write-only string), local_venda (nested), local_venda_text (write-only), autor |
| `AluguelSerializer`       | Aluguel           | categoria (write-only), tags (write-only string), local_aluguel (nested), local_aluguel_text (write-only), autor |
| `ExplicacaoSerializer`    | accounts.Explicacao | categoria (write-only), tags (write-only string), localizacao (nested), autor |
| `DashboardUserSerializer` | CustomUser        | school_nome (read-only)                        |
| `ProductSerializer`       | Product           | Todos os campos                                |
| `TutoriaItemSerializer`   | TutoriaItem       | Todos os campos                                |
| `InqueritoSerializer`     | Inquerito         | categoria (write-only string), categoria_id, categoria_nome, tags (write-only string), tag_names |
| `CompetitionSerializer`   | Competition       | categoria (write-only string), categoria_id, categoria_nome, tags (write-only string), tag_names |
| `WinnerSerializer`        | Winner            | Todos os campos                                |
| `ResumoSerializer`        | Resumo            | Todos os campos                                |
| `LostFoundItemSerializer` | LostFoundItem     | categoria (write-only string), categoria_id, categoria_nome, tags (write-only string), tag_names |
| `MonografiaSerializer`    | Monografia        | categoria (write-only string), categoria_id, categoria_nome, tags (write-only string), tag_names |
| `TutorSerializer`         | Tutor             | Todos os campos                                |
| `LocalizacaoSerializer`   | Localizacao       | Todos os campos                                |
| `ActivitySerializer`      | Activity          | Todos os campos                                |

---

## 4. Views (Controladores)

### App `accounts`

| View                         | Tipo                    | Endpoint                            | Métodos       | Descrição                                    |
|------------------------------|-------------------------|--------------------------------------|---------------|----------------------------------------------|
| `RegisterView`               | CreateAPIView           | `/api/v1/register/`                  | POST          | Registo de novo utilizador                   |
| `LoginView`                  | APIView                 | `/api/v1/login/`                     | POST          | Login (studentNumber/workerNumber/email + password) → gera OTP |
| `VerifyOTPView`              | APIView                 | `/api/v1/verify-otp/`                | POST          | Verifica OTP → retorna JWT tokens            |
| `DashboardStatsView`         | APIView                 | `/api/v1/dashboard/stats/`           | GET           | Contagens de utilizadores e publicações      |
| `DashboardChartsView`        | APIView                 | `/api/v1/dashboard/charts/`          | GET           | Dados para gráficos (utilizadores por role, publicações por categoria) |
| `DashboardUsersView`         | APIView                 | `/api/v1/dashboard/users/`           | GET           | Lista simples de utilizadores para dashboard  |
| `PublicationListCreateView`  | APIView                 | `/api/v1/publications/`              | GET           | Feed global de todas as publicações (com filtros: q, tipo, published, scope) |
| `PublicationDetailUpdateView`| APIView                 | `/api/v1/publications/{tipo}/{pk}/`  | PATCH, DELETE | Atualizar ou soft-deletar publicação         |
| `PublicationRestoreAPIView`  | APIView                 | `/api/v1/publications/{tipo}/{pk}/restore/` | POST    | Restaurar publicação soft-deletada           |
| `StudentListView`            | APIView                 | `/api/v1/students/`                  | GET           | Lista de estudantes                          |
| `TeacherListView`            | APIView                 | `/api/v1/teachers/`                  | GET           | Lista de professores                         |
| `AdminListView`              | APIView                 | `/api/v1/admins/`                    | GET           | Lista de administradores                     |
| `DeleteUserView`             | APIView                 | `/api/v1/users/delete/{pk}/`         | DELETE        | Soft delete de utilizador                    |
| `UserRestoreAPIView`         | APIView                 | `/api/v1/users/restore/{pk}/`        | POST          | Restaurar utilizador soft-deletado           |
| `UserListAPIView`            | ListAPIView             | `/api/v1/users/`                     | GET           | Lista de utilizadores (com DashboardUserSerializer) |
| `DeletedUserListAPIView`     | ListAPIView             | `/api/v1/users/deleted/`             | GET           | Lista de utilizadores deletados              |
| `UserDetailUpdateAPIView`    | RetrieveUpdateAPIView   | `/api/v1/users/{pk}/`                | GET, PATCH    | Detalhes e atualização de utilizador         |
| `SchoolViewSet`              | ModelViewSet            | `/api/v1/schools/`                   | CRUD          | CRUD de escolas                              |
| `CategoriaViewSet`           | ModelViewSet            | `/api/v1/categorias/`                | CRUD          | CRUD de categorias (com ensure_default_categories) |
| `LocalizacaoViewSet`         | ModelViewSet            | `/api/v1/localizacoes/`              | CRUD          | CRUD de localizações                         |
| `ExplicacaoViewSet`          | SoftDeleteModelViewSet  | `/api/v1/explicacoes/`              | CRUD          | CRUD de explicações (accounts model)         |
| `VendaViewSet`               | SoftDeleteModelViewSet  | `/api/v1/vendas/`                    | CRUD          | CRUD de vendas                               |
| `AluguelViewSet`             | SoftDeleteModelViewSet  | `/api/v1/alugueis/`                  | CRUD          | CRUD de aluguéis                             |
| `ActivityListView`           | APIView                 | `/api/v1/activities/`                | GET           | Últimas 10 atividades                        |

### App `api`

| View                    | Tipo                    | Endpoint                        | Métodos | Descrição                            |
|-------------------------|-------------------------|---------------------------------|---------|--------------------------------------|
| `ProductViewSet`        | ModelViewSet            | `/api/v1/products/`             | CRUD    | CRUD de produtos (landing page)      |
| `TutoriaItemViewSet`    | ModelViewSet            | `/api/v1/tutoria/`              | CRUD    | CRUD de itens de tutoria (landing)   |
| `InqueritoViewSet`      | SoftDeleteModelViewSet  | `/api/v1/inqueritos/`           | CRUD    | CRUD de inquéritos (+ vote action)   |
| `CompetitionViewSet`    | SoftDeleteModelViewSet  | `/api/v1/competicoes/`          | CRUD    | CRUD de competições                  |
| `WinnerViewSet`         | ModelViewSet            | `/api/v1/vencedores/`           | CRUD    | CRUD de vencedores                   |
| `ExplicacaoViewSet`     | ModelViewSet            | (NÃO REGISTADO)                 | —       | Código morto (removido)              |
| `ResumoViewSet`         | ModelViewSet            | `/api/v1/resumos/`              | CRUD    | CRUD de resumos                      |
| `LostFoundItemViewSet`  | SoftDeleteModelViewSet  | `/api/v1/lostfound/`            | CRUD    | CRUD de perdidos e achados           |
| `MonografiaViewSet`     | SoftDeleteModelViewSet  | `/api/v1/monografias/`          | CRUD    | CRUD de monografias                  |
| `TutorViewSet`          | ModelViewSet            | `/api/v1/tutores/`              | CRUD    | CRUD de tutores                      |

---

## 5. Endpoints da API

Base URL: `http://127.0.0.1:8000/api/v1/`

### Autenticação

| Método | Endpoint              | Body                                      | Resposta                                  |
|--------|-----------------------|-------------------------------------------|-------------------------------------------|
| POST   | `/register/`          | `{username, email, password, role, school, studentNumber/workerNumber}` | Utilizador criado      |
| POST   | `/login/`             | `{login, password}`                       | `{requires_otp: true, user_id}`           |
| POST   | `/verify-otp/`        | `{user_id, code}`                         | `{access, refresh, role}`                 |

### Utilizadores

| Método | Endpoint                    | Descrição                        |
|--------|-----------------------------|----------------------------------|
| GET    | `/users/`                   | Lista todos os utilizadores      |
| GET    | `/users/{pk}/`              | Detalhes de um utilizador        |
| PATCH  | `/users/{pk}/`              | Atualizar utilizador             |
| GET    | `/users/deleted/`           | Lista utilizadores deletados     |
| DELETE | `/users/delete/{pk}/`       | Soft delete utilizador           |
| POST   | `/users/restore/{pk}/`      | Restaurar utilizador             |
| GET    | `/students/`                | Lista estudantes                 |
| GET    | `/teachers/`                | Lista professores                |
| GET    | `/admins/`                  | Lista administradores            |

### Dashboard

| Método | Endpoint                    | Descrição                                    |
|--------|-----------------------------|----------------------------------------------|
| GET    | `/dashboard/stats/`         | Estatísticas (contagens)                      |
| GET    | `/dashboard/charts/`        | Dados para gráficos                           |
| GET    | `/dashboard/users/`         | Lista simplificada de utilizadores            |
| GET    | `/publications/`            | Feed global de publicações (com filtros)      |
| GET    | `/publications/{tipo}/{pk}/`| Detalhes de uma publicação                    |
| PATCH  | `/publications/{tipo}/{pk}/`| Atualizar publicação                          |
| DELETE | `/publications/{tipo}/{pk}/`| Soft delete publicação                        |
| POST   | `/publications/{tipo}/{pk}/restore/` | Restaurar publicação                 |
| GET    | `/activities/`              | Últimas atividades                            |

### Conteúdo (CRUD completo)

| Método | Endpoint              | Modelo                |
|--------|-----------------------|-----------------------|
| CRUD   | `/schools/`           | School                |
| CRUD   | `/categorias/`        | Categoria             |
| CRUD   | `/localizacoes/`      | Localizacao           |
| CRUD   | `/explicacoes/`       | accounts.Explicacao   |
| CRUD   | `/vendas/`            | Venda                 |
| CRUD   | `/alugueis/`          | Aluguel               |
| CRUD   | `/products/`          | Product               |
| CRUD   | `/tutoria/`           | TutoriaItem           |
| CRUD   | `/inqueritos/`        | Inquerito             |
| POST   | `/inqueritos/{id}/vote/` | Votar num inquérito |
| CRUD   | `/competicoes/`       | Competition           |
| CRUD   | `/vencedores/`        | Winner                |
| CRUD   | `/resumos/`           | Resumo                |
| CRUD   | `/lostfound/`         | LostFoundItem         |
| CRUD   | `/monografias/`       | Monografia            |
| CRUD   | `/tutores/`           | Tutor                 |

---

## 6. Fluxo de Dados

```
PostgreSQL
    ↓ (Django ORM)
Models (accounts/models.py, api/models.py)
    ↓ (DRF Serializers)
Serializers (accounts/serializers.py, api/serializers.py)
    ↓ (DRF Views/ViewSets)
API Views (accounts/views.py, api/views.py)
    ↓ (URL routing - api/urls.py + lici_main/urls.py)
API Endpoints → GET/POST/PATCH/DELETE JSON
    ↓ (Axios HTTP)
Service Layer (frontend/src/services/*.js)
    ↓ (React hooks: useState/useEffect)
Pages/Components (frontend/src/pages/*.jsx, components/**/*.jsx)
    ↓ (JSX render)
Browser UI
```

### Notas importantes:

1. **Soft delete**: Modelos com `is_deleted` e `deleted_at` são filtrados automaticamente por `SoftDeleteModelViewSet.get_queryset()` para mostrar apenas registos ativos.

2. **Dois modelos Explicacao**: O modelo em `api/models.py` é um modelo standalone (não usado pelo frontend). O modelo em `accounts/models.py` herda de `Publicacao` e é o usado pela API `/api/v1/explicacoes/`.

3. **Autenticação**: O login usa `studentNumber`, `workerNumber` ou `email` (não `username`). O `username` é usado apenas como nome de exibição.

4. **Paginação**: O DRF usa `PageNumberPagination` com `PAGE_SIZE=10` por defeito. O frontend lida com `res.data.results || res.data`.
