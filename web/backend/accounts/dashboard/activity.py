from django.db import models
from django.conf import settings

class Activity(models.Model):

    title = models.CharField(max_length=255)

    description = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)