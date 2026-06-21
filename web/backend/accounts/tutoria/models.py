from django.db import models
from publicacoes.model import Publicacao

class Monografia(Publicacao):
    autor = models.CharField(max_length=250)
    curso = models.CharField(max_length=200)
    area = models.CharField(max_length=300)
    ano = models.IntegerField()
    pdf= models.FileField(
        upload_to="monografia/"
    )
    def __str__(self):
        return self.titulo