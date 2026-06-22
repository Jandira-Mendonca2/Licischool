import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'lici_main.settings')
django.setup()

from api.models import (
    Product, TutoriaItem, Inquerito, Competition, Winner,
    Explicacao, Resumo, LostFoundItem, Monografia, Tutor
)
from accounts.models import (
    Explicacao as AccountsExplicacao,
    Venda, Aluguel,
    Categoria, Tag, School, Localizacao,
)
from django.contrib.auth import get_user_model

User = get_user_model()

# Limpar tabelas
Product.objects.all().delete()
TutoriaItem.objects.all().delete()
Inquerito.objects.all().delete()
Competition.objects.all().delete()
Winner.objects.all().delete()
Explicacao.objects.all().delete()  # api_explicacao
AccountsExplicacao.objects.all().delete()  # accounts_explicacao
Resumo.objects.all().delete()
LostFoundItem.objects.all().delete()
Monografia.objects.all().delete()
Tutor.objects.all().delete()
Venda.objects.all().delete()
Aluguel.objects.all().delete()

# Garantir categorias padrão
from accounts.serializers import ensure_default_categories
ensure_default_categories()

# Seed Products
products = [
    {"title": "Laptop Dell i7", "subtitle": "Laptop para estudos e programação", "author": "Jandira", "price": 450000.00, "aos_delay": "0", "status": "Disponível"},
    {"title": "Teclado Mecânico", "subtitle": "Teclado RGB para gaming", "author": "Jandira", "price": 25000.00, "aos_delay": "200", "status": "Esgotado"},
    {"title": "Auscultadores Pro", "subtitle": "Acessórios e áudio de alta qualidade", "author": "Jandira", "price": 20000.00, "aos_delay": "400", "status": "Disponível"},
    {"title": "Rato Sem Fios", "subtitle": "Rato ergonómico para produtividade", "author": "Jandira", "price": 5000.00, "aos_delay": "600", "status": "Disponível"},
]
for p in products:
    Product.objects.create(**p)

# Seed TutoriaItems (Landing Page)
tutoria = [
    {"title": "Tutores", "subtitle": "Acesso aos melhores tutores.", "published": "Fev 23, 2026 By ISPI"},
    {"title": "Monografia", "subtitle": "Apoio na sua monografia.", "published": "Fev 23, 2026 By ISPI"},
    {"title": "Finalistas", "subtitle": "Apoio aos estudantes finalistas.", "published": "Fev 23, 2026 By ISPI"},
]
for t in tutoria:
    TutoriaItem.objects.create(**t)

# Seed Inqueritos
inqueritos = [
    {
        "question": "Como avalias o serviço do Refeitório da LiciSchool?",
        "description": "Ajuda a administração a melhorar a qualidade das refeições servidas diariamente.",
        "option1": "Excelente", "option2": "Bom", "option3": "Razoável", "option4": "Fraco",
        "votes1": 42, "votes2": 35, "votes3": 15, "votes4": 8
    },
    {
        "question": "Qual é a tua área de programação preferida?",
        "description": "Queremos saber os interesses gerais dos estudantes para organizar novos workshops.",
        "option1": "Desenvolvimento Web", "option2": "Inteligência Artificial", "option3": "Mobile Apps", "option4": "Cibersegurança",
        "votes1": 89, "votes2": 105, "votes3": 54, "votes4": 32
    },
]
for i in inqueritos:
    Inquerito.objects.create(**i)

# Seed Competicoes
competicoes = [
    {
        "title": "Hackathon Universitário",
        "dias": "12 - 14 Junho",
        "horario": "08h - 18h",
        "publico": "Estudantes Universitários",
        "tema": "Soluções de IA para Educação",
        "requisitos": "Conhecimentos em programação e design de produto.",
        "turma": "Opcional",
        "disciplina": "Programação",
        "curso": "Eng. Informática",
        "premio": "500.000 Kz"
    },
    {
        "title": "Concurso de Matemática",
        "dias": "20 Junho",
        "horario": "09h - 12h",
        "publico": "Ensino Médio",
        "tema": "Álgebra e Geometria",
        "requisitos": "Domínio básico de matemática do ensino secundário.",
        "turma": "12ª Classe",
        "disciplina": "Matemática",
        "curso": "",
        "premio": "200.000 Kz"
    }
]
for c in competicoes:
    Competition.objects.create(**c)

# Seed Winners
vencedores = [
    {"nome": "Maria Silva", "competencia": "Hackathon Universitário", "ano": "2025", "premio": "500.000 Kz"},
    {"nome": "Carlos Mendes", "competencia": "Concurso de Matemática", "ano": "2024", "premio": "200.000 Kz"}
]
for v in vencedores:
    Winner.objects.create(**v)

# Obter ou criar utilizador padrão para as seed
default_user = User.objects.filter(email="sistema@lici.local").first()
if not default_user:
    default_user = User.objects.create_user(
        username="sistema",
        email="sistema@lici.local",
        password="Sistema123!",
        role="admin",
        workerNumber="Ad000001",
    )
else:
    if not default_user.check_password("Sistema123!"):
        default_user.set_password("Sistema123!")
        default_user.save()

# Seed Explicacoes (accounts model — usada pelo endpoint /api/v1/explicacoes/)
categoria_explicacao = Categoria.objects.filter(name__iexact="Académico").first()
explicacoes_data = [
    {"disciplina": "Análise Matemática", "explicador": "Prof. Carlos Mendes", "horario": "Seg - Qua | 14h às 16h", "vagas": 12, "nivel": "1º Ano"},
    {"disciplina": "Programação Web", "explicador": "Eng. Paulo Costa", "horario": "Ter - Qui | 10h às 12h", "vagas": 5, "nivel": "2º Ano"},
    {"disciplina": "Física", "explicador": "Dr. Marta Silva", "horario": "Seg - Sex | 08h às 10h", "vagas": 8, "nivel": "1º Ano"},
    {"disciplina": "Inteligência Artificial", "explicador": "Dr. João Pedro", "horario": "Sábados | 09h às 13h", "vagas": 3, "nivel": "3º Ano"},
]
for exp in explicacoes_data:
    AccountsExplicacao.objects.create(
        titulo=exp["disciplina"],
        disciplina=exp["disciplina"],
        explicador=exp["explicador"],
        horario=exp["horario"],
        vagas=exp["vagas"],
        nivel=exp["nivel"],
        utilizador=default_user,
        categoria=categoria_explicacao,
        published=True,
    )

# Seed Vendas
categoria_venda = Categoria.objects.filter(name__iexact="Tecnologia").first()
vendas_data = [
    {"nome_produto": "Laptop Dell i7", "preco": 450000.00, "contacto": "923 000 111", "status": "Disponível", "descricao": "Laptop para estudos e programação"},
    {"nome_produto": "Teclado Mecânico RGB", "preco": 25000.00, "contacto": "923 000 111", "status": "Disponível", "descricao": "Teclado mecânico com iluminação RGB"},
    {"nome_produto": "Auscultadores Bluetooth", "preco": 15000.00, "contacto": "923 000 222", "status": "Esgotado", "descricao": "Auscultadores sem fios"},
]
for v in vendas_data:
    Venda.objects.create(
        titulo=v["nome_produto"],
        nome_produto=v["nome_produto"],
        preco=v["preco"],
        contacto=v["contacto"],
        status=v["status"],
        descricao=v["descricao"],
        utilizador=default_user,
        categoria=categoria_venda,
        published=True,
    )

# Seed Alugueis
categoria_aluguel = Categoria.objects.filter(name__iexact="Livros").first()
alugueis_data = [
    {"nome_produto": "Manual de Álgebra Linear", "preco_dia": 500.00, "contacto": "923 000 333", "descricao": "Manual de Álgebra Linear para 1º Ano"},
    {"nome_produto": "Calculadora Científica", "preco_dia": 200.00, "contacto": "923 000 333", "descricao": "Calculadora científica para exames"},
    {"nome_produto": "Tablet para Leitura", "preco_dia": 1000.00, "contacto": "923 000 444", "descricao": "Tablet para leitura de artigos académicos"},
]
for a in alugueis_data:
    Aluguel.objects.create(
        titulo=a["nome_produto"],
        nome_produto=a["nome_produto"],
        preco_dia=a["preco_dia"],
        contacto=a["contacto"],
        descricao=a["descricao"],
        utilizador=default_user,
        categoria=categoria_aluguel,
        published=True,
        disponivel=True,
    )

# Seed Resumos
resumos = [
    {"titulo": "Resumo de Matemática", "disciplina": "Matemática", "autor": "Maria Silva", "anoLectivo": "2025", "anoCurricular": "1º Ano", "tipo": "Estudante"},
    {"titulo": "Teste Simulado de Física", "disciplina": "Física", "autor": "Prof. Carlos Mendes", "anoLectivo": "2025", "anoCurricular": "1º Ano", "tipo": "Professor"},
    {"titulo": "Resumo de Programação Web", "disciplina": "Programação Web", "autor": "Eng. Paulo Costa", "anoLectivo": "2025", "anoCurricular": "3º Ano", "tipo": "Professor"}
]
for r in resumos:
    Resumo.objects.create(**r)

# Seed LostFoundItems
lostfound = [
    {
        "type": "perdido",
        "titulo": "Carteira Preta",
        "descricao": "Carteira preta com documentos pessoais e cartão universitário.",
        "local": "Biblioteca Central",
        "data": "12 Maio 2026",
        "contacto": "923 000 111",
        "recompensa": "10.000 Kz",
        "onde": "Departamento de Informática",
        "imagem": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800"
    },
    {
        "type": "achado",
        "titulo": "Telemóvel Samsung",
        "descricao": "Telemóvel encontrado próximo ao bloco B com capa protetora azul.",
        "local": "Parque da Universidade",
        "data": "10 Maio 2026",
        "contacto": "944 000 222",
        "devolucao": "Seg - Sex | 08h às 16h",
        "onde": "Secretaria Académica",
        "imagem": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800"
    }
]
for lf in lostfound:
    LostFoundItem.objects.create(**lf)

# Seed Monografias
monografias = [
    {"titulo": "Sistema Inteligente de Gestão Escolar", "autor": "Maria Silva", "nota": 18, "area": "Desenvolvimento Web"},
    {"titulo": "Inteligência Artificial na Educação", "autor": "Carlos Mendes", "nota": 20, "area": "IA"},
    {"titulo": "Segurança em Redes Empresariais", "autor": "Ana Costa", "nota": 15, "area": "Redes"}
]
for m in monografias:
    Monografia.objects.create(**m)

# Seed Tutores
tutores = [
    {"nome": "Dr. João Pedro", "area": "IA", "alunos": 5},
    {"nome": "Prof. Marta Silva", "area": "Redes", "alunos": 10},
    {"nome": "Eng. Paulo Costa", "area": "Desenvolvimento Web", "alunos": 3}
]
for tu in tutores:
    Tutor.objects.create(**tu)

print("Seed completed successfully!")
