from django.contrib import admin
from .models import CustomUser, Instituicao, Licenca


class CustomUserAdmin(admin.ModelAdmin):
    list_display = ["username", "email", "role", "instituicao", "is_deleted"]
    list_filter = ["role", "instituicao", "is_deleted"]


admin.site.register(CustomUser, CustomUserAdmin)
admin.site.register(Instituicao)
admin.site.register(Licenca)

# Register your models here.
