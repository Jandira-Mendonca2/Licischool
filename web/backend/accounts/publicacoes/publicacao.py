from django.db import models
from django.conf import settings



from django.db import models



#Classe pai das publicacoes

class Publicacao(models.Model):
    titulo = models.CharField(max_length=500)
    imagem = models.ImageField(
        upload_to="publicacoes/",
        blank=True,
        null=True
    )
    categoria = models.ForeignKey(
        Categoria,
        on_delete=models.SET_NULL,
        blank=True 
        null = True #opcional no db
    )
    descricao = models.TextField(
        blank=True,
        null=True
    )
    tags = models.ManyToManyField(
        Tag,
        blank=True
    )
    utilizador = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete= models.CASCADE
    )
    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    published = models.BooleanField(default=True)


    class Meta:
        abstract = True

class Explicacao(Publicacao):
    explicador = models.CharFild(max_lenght=350)
    horario = models.CharField(max_length=15)
    local = models.ForeignKey(
        Localizacao,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    curso = models.CharField(max_length=300)
    disciplina = models.CharField(max_length=400)
    anoCurricular = models.CharField(max_length=18)
    preco = models.CharField(max_length=40)


