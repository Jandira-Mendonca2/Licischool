from django.db import models


class Product(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image_url = models.ImageField(upload_to="products/", blank=True, null=True)
    aos_delay = models.CharField(max_length=10, default="0")
    status = models.CharField(max_length=25, default="Disponível")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class TutoriaItem(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.TextField()
    published = models.CharField(max_length=100)
    image_url = models.ImageField(upload_to="tutoria/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Inquerito(models.Model):
    question = models.CharField(max_length=300)
    description = models.TextField(blank=True, null=True)
    imagem = models.ImageField(upload_to="inqueritos/", blank=True, null=True)
    categoria = models.ForeignKey(
        "accounts.Categoria",
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )
    tags = models.ManyToManyField("accounts.Tag", blank=True)
    published = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)
    option1 = models.CharField(max_length=150)
    option2 = models.CharField(max_length=150)
    option3 = models.CharField(max_length=150, blank=True, null=True)
    option4 = models.CharField(max_length=150, blank=True, null=True)
    votes1 = models.IntegerField(default=0)
    votes2 = models.IntegerField(default=0)
    votes3 = models.IntegerField(default=0)
    votes4 = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.question


class Competition(models.Model):
    title = models.CharField(max_length=200)
    descricao = models.TextField(blank=True, null=True)
    imagem = models.ImageField(upload_to="competicoes/", blank=True, null=True)
    categoria = models.ForeignKey(
        "accounts.Categoria",
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )
    tags = models.ManyToManyField("accounts.Tag", blank=True)
    published = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)
    dias = models.CharField(max_length=100)
    horario = models.CharField(max_length=100)
    publico = models.CharField(max_length=150)
    tema = models.CharField(max_length=200)
    requisitos = models.TextField()
    turma = models.CharField(max_length=100, blank=True, null=True)
    disciplina = models.CharField(max_length=150, blank=True, null=True)
    curso = models.CharField(max_length=150, blank=True, null=True)
    premio = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Winner(models.Model):
    nome = models.CharField(max_length=200)
    competencia = models.CharField(max_length=200)
    ano = models.CharField(max_length=10)
    premio = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nome} - {self.competencia}"


class Explicacao(models.Model):
    disciplina = models.CharField(max_length=200)
    explicador = models.CharField(max_length=200)
    horario = models.CharField(max_length=100)
    vagas = models.IntegerField(default=5)
    nivel = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.disciplina


class Resumo(models.Model):
    titulo = models.CharField(max_length=200)
    disciplina = models.CharField(max_length=200)
    autor = models.CharField(max_length=200)
    anoLectivo = models.CharField(max_length=20)
    anoCurricular = models.CharField(max_length=50)
    tipo = models.CharField(max_length=50)  # "Professor" ou "Estudante"
    file_url = models.FileField(upload_to="resumos/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo


class LostFoundItem(models.Model):
    TYPE_CHOICES = (
        ("perdido", "Perdido"),
        ("achado", "Achado"),
    )
    type = models.CharField(max_length=15, choices=TYPE_CHOICES, default="perdido")
    titulo = models.CharField(max_length=200)
    descricao = models.TextField()
    categoria = models.ForeignKey(
        "accounts.Categoria",
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )
    tags = models.ManyToManyField("accounts.Tag", blank=True)
    published = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)
    local = models.CharField(max_length=200)
    data = models.CharField(max_length=100)
    contacto = models.CharField(max_length=50)
    recompensa = models.CharField(max_length=100, blank=True, null=True)
    devolucao = models.CharField(max_length=100, blank=True, null=True)
    onde = models.CharField(max_length=200)
    imagem = models.ImageField(upload_to="lostfound/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"[{self.type.upper()}] {self.titulo}"


class Monografia(models.Model):
    titulo = models.CharField(max_length=300)
    descricao = models.TextField(blank=True, null=True)
    imagem = models.ImageField(upload_to="monografias/capas/", blank=True, null=True)
    categoria = models.ForeignKey(
        "accounts.Categoria",
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )
    tags = models.ManyToManyField("accounts.Tag", blank=True)
    published = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)
    autor = models.CharField(max_length=200)
    nota = models.IntegerField(null=True, blank=True)
    area = models.CharField(max_length=150)
    file_url = models.FileField(upload_to="monografias/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo


class Tutor(models.Model):
    user = models.OneToOneField(
        "accounts.CustomUser", on_delete=models.CASCADE, null=True, blank=True
    )
    nome = models.CharField(max_length=200)
    area = models.CharField(max_length=150)
    alunos = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome
