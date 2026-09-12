import re
import uuid
from datetime import date, timedelta

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone


PLANOS = {
    "BASICO": {"max_estudantes": 500, "max_uploads": 1000, "label": "Básico"},
    "PREMIUM": {"max_estudantes": 5000, "max_uploads": 10000, "label": "Premium"},
    "ENTERPRISE": {"max_estudantes": None, "max_uploads": None, "label": "Enterprise"},
}

PLANO_CHOICES = [(k, v["label"]) for k, v in PLANOS.items()]


class Instituicao(models.Model):
    nome = models.CharField(max_length=200)
    email = models.EmailField(unique=True)
    telefone = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return self.nome


class Licenca(models.Model):
    instituicao = models.OneToOneField(
        Instituicao, on_delete=models.CASCADE, related_name="licenca"
    )
    codigo = models.CharField(
        max_length=50, unique=True, default=uuid.uuid4
    )
    plano = models.CharField(
        max_length=50, choices=PLANO_CHOICES, default="BASICO"
    )
    data_inicio = models.DateField()
    data_fim = models.DateTimeField()
    ativa = models.BooleanField(default=True)

    @property
    def valida(self):
        return self.ativa and self.data_fim >= timezone.now()

    def __str__(self):
        return f"{self.instituicao.nome} - {self.plano}"


class School(models.Model):
    nome = models.CharField(max_length=100)

    def __str__(self):
        return self.nome


class CustomUser(AbstractUser):
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    username = models.CharField(
        max_length=150,
        unique=False,
    )
    ROLE_CHOICES = (
        ("admin", "Admin"),
        ("student", "Student"),
        ("teacher", "Teacher"),
        ("tutor", "Tutor"),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="student")
    studentNumber = models.CharField(
        max_length=6,
        # unique=True,
        null=True,
        blank=True,
    )

    email = models.EmailField(unique=True)
    telefone = models.CharField(max_length=20, blank=True, null=True)
    workerNumber = models.CharField(max_length=8, unique=True, null=True, blank=True)

    school = models.ForeignKey(
        School,
        on_delete=models.SET_NULL,
        # max_length=100,
        blank=True,
        null=True,
    )

    curso = models.CharField(max_length=100, blank=True, null=True)

    foto_perfil = models.ImageField(upload_to="profiles/", blank=True, null=True)

    descricao = models.CharField(max_length=100, blank=True, null=True)
    anoTutoria = models.PositiveIntegerField(null=True, blank=True)

    instituicao = models.ForeignKey(
        Instituicao, on_delete=models.SET_NULL, null=True, blank=True
    )
    is_tutor = models.BooleanField(default=False)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)

    def clean(self):

        if self.role == "student":
            if not self.studentNumber:
                raise ValidationError("Estudante deve possuir número de estudante.")

            if not re.match(r"^\d{6}$", self.studentNumber):
                raise ValidationError("Número de estudante deve conter 6 dígitos.")

        elif self.role == "teacher":
            if not self.workerNumber:
                raise ValidationError("Professor deve possuir workerNumber.")

            if not re.match(r"^Pr\d{6}$", self.workerNumber):
                raise ValidationError("Formato válido: Pr111111")

        elif self.role == "admin":
            if not self.workerNumber:
                raise ValidationError("Administrador deve possuir workerNumber.")

            if not re.match(r"^Ad\d{6}$", self.workerNumber):
                raise ValidationError("Formato válido: Ad111111")

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["studentNumber", "school"], name="student_number_por_escola"
            ),
        ]

    def __str__(self):
        return f"{self.username} ({self.role})"


# Create your models here.


# User = get_user_model()


class OTP(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)

    code = models.CharField(max_length=6)

    created_at = models.DateTimeField(auto_now_add=True)

    expires_at = models.DateTimeField()

    is_used = models.BooleanField(default=False)

    def is_valid(self):
        return not self.is_used and timezone.now() < self.expires_at

    @classmethod
    def create_otp(cls, user, code):
        return cls.objects.create(
            user=user, code=code, expires_at=timezone.now() + timedelta(minutes=5)
        )


class Categoria(models.Model):
    name = models.CharField(max_length=100, unique=True)

    description = models.TextField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Localizacao(models.Model):
    provincia = models.CharField(max_length=100)

    municipio = models.CharField(max_length=100)

    endereco = models.CharField(max_length=255)

    latitude = models.DecimalField(
        max_digits=9, decimal_places=6, null=True, blank=True
    )

    longitude = models.DecimalField(
        max_digits=9, decimal_places=6, null=True, blank=True
    )

    def __str__(self):
        return self.endereco


class Publicacao(models.Model):
    titulo = models.CharField(max_length=500)
    imagem = models.ImageField(upload_to="publicacoes/", blank=True, null=True)
    categoria = models.ForeignKey(
        Categoria, max_length=150, on_delete=models.SET_NULL, null=True, blank=True
    )
    descricao = models.TextField(blank=True, null=True)
    tags = models.ManyToManyField(Tag, blank=True)
    utilizador = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    published = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)

    # class Meta:
    #     abstract = True


class Explicacao(Publicacao):
    disciplina = models.CharField(max_length=100)

    explicador = models.CharField(max_length=100)

    horario = models.CharField(max_length=100)

    vagas = models.IntegerField()

    nivel = models.CharField(max_length=50)

    localizacao = models.ForeignKey(
        Localizacao, on_delete=models.CASCADE, null=True, blank=True
    )

    def __str__(self):
        return self.disciplina


class Activity(models.Model):
    action = models.CharField(max_length=255)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.action


class Venda(Publicacao):
    nome_produto = models.CharField(max_length=200)

    preco = models.DecimalField(max_digits=10, decimal_places=2)

    local_venda = models.ForeignKey(Localizacao, on_delete=models.SET_NULL, null=True)

    possui_entrega = models.BooleanField(default=False)

    contacto = models.CharField(max_length=30)

    status = models.CharField(max_length=30, default="Disponível")

    def __str__(self):
        return self.nome_produto


class Aluguel(Publicacao):
    nome_produto = models.CharField(max_length=200)

    preco_dia = models.DecimalField(max_digits=10, decimal_places=2)

    local_aluguel = models.ForeignKey(Localizacao, on_delete=models.SET_NULL, null=True)

    possui_entrega = models.BooleanField(default=False)

    contacto = models.CharField(max_length=30)

    disponivel = models.BooleanField(default=True)

    def __str__(self):
        return self.nome_produto


# class OTP(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     code = models.CharField(max_length=6)
#     created_at = models.DateTimeField(auto_now_add=True)
#     is_used = models.BooleanField(default=False)
