from accounts.models import Categoria
from accounts.serializers import resolve_category, resolve_tags
from rest_framework import serializers

from .models import (
    Competition,
    Explicacao,
    Inquerito,
    LostFoundItem,
    Monografia,
    Product,
    Resumo,
    Tutor,
    TutoriaItem,
    Winner,
)


class CategoryAwareSerializerMixin:
    def resolve_category(self, validated_data):
        category_value = validated_data.pop("categoria", serializers.empty)
        resolved_tags = self.extract_tags(validated_data)

        if category_value is not serializers.empty:
            validated_data["categoria"] = resolve_category(category_value)
        elif self.instance is None:
            validated_data.setdefault("categoria", None)

        return validated_data, resolved_tags

    def extract_tags(self, validated_data):
        tag_value = validated_data.pop("tags", serializers.empty)
        if tag_value is serializers.empty:
            return serializers.empty
        return resolve_tags(tag_value)

    def apply_tags(self, instance, resolved_tags):
        if resolved_tags is not serializers.empty and hasattr(instance, "tags"):
            instance.tags.set(resolved_tags)

    def get_tag_names(self, obj):
        return [tag.name for tag in obj.tags.all()] if hasattr(obj, "tags") else []

    @staticmethod
    def text_or_default(value, default):
        if value in (None, ""):
            return default
        return value


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"


class TutoriaItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = TutoriaItem
        fields = "__all__"


class InqueritoSerializer(CategoryAwareSerializerMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()

    class Meta:
        model = Inquerito
        fields = [
            "id",
            "question",
            "description",
            "imagem",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "published",
            "option1",
            "option2",
            "option3",
            "option4",
            "votes1",
            "votes2",
            "votes3",
            "votes4",
            "created_at",
        ]
        extra_kwargs = {
            "question": {"required": False, "allow_blank": True},
            "option1": {"required": False, "allow_blank": True},
            "option2": {"required": False, "allow_blank": True},
            "option3": {"required": False, "allow_blank": True},
            "option4": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        pergunta = self.text_or_default(validated_data.get("question"), "Inquérito")
        validated_data["question"] = pergunta
        validated_data["option1"] = self.text_or_default(
            validated_data.get("option1"),
            "Opção 1",
        )
        validated_data["option2"] = self.text_or_default(
            validated_data.get("option2"),
            "Opção 2",
        )
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        if "question" in validated_data:
            validated_data["question"] = self.text_or_default(
                validated_data.get("question"),
                instance.question,
            )
        if "option1" in validated_data:
            validated_data["option1"] = self.text_or_default(
                validated_data.get("option1"),
                instance.option1,
            )
        if "option2" in validated_data:
            validated_data["option2"] = self.text_or_default(
                validated_data.get("option2"),
                instance.option2,
            )
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class CompetitionSerializer(CategoryAwareSerializerMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()

    class Meta:
        model = Competition
        fields = [
            "id",
            "title",
            "descricao",
            "imagem",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "published",
            "dias",
            "horario",
            "publico",
            "tema",
            "requisitos",
            "turma",
            "disciplina",
            "curso",
            "premio",
            "created_at",
        ]
        extra_kwargs = {
            "title": {"required": False, "allow_blank": True},
            "dias": {"required": False, "allow_blank": True},
            "horario": {"required": False, "allow_blank": True},
            "publico": {"required": False, "allow_blank": True},
            "tema": {"required": False, "allow_blank": True},
            "requisitos": {"required": False, "allow_blank": True},
            "premio": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        titulo = self.text_or_default(validated_data.get("title"), "Competição")
        validated_data["title"] = titulo
        validated_data["dias"] = self.text_or_default(
            validated_data.get("dias"), "A definir"
        )
        validated_data["horario"] = self.text_or_default(
            validated_data.get("horario"), "A definir"
        )
        validated_data["publico"] = self.text_or_default(
            validated_data.get("publico"), "Não informado"
        )
        validated_data["tema"] = self.text_or_default(
            validated_data.get("tema"), titulo
        )
        validated_data["requisitos"] = self.text_or_default(
            validated_data.get("requisitos"), "Sem requisitos informados"
        )
        validated_data["premio"] = self.text_or_default(
            validated_data.get("premio"), "Sem prémio definido"
        )
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        for field, current in {
            "title": instance.title,
            "dias": instance.dias,
            "horario": instance.horario,
            "publico": instance.publico,
            "tema": instance.tema,
            "requisitos": instance.requisitos,
            "premio": instance.premio,
        }.items():
            if field in validated_data:
                validated_data[field] = self.text_or_default(
                    validated_data.get(field),
                    current,
                )
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class WinnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Winner
        fields = "__all__"


class ExplicacaoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Explicacao
        fields = "__all__"


class ResumoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resumo
        fields = "__all__"


class LostFoundItemSerializer(
    CategoryAwareSerializerMixin, serializers.ModelSerializer
):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()

    class Meta:
        model = LostFoundItem
        fields = [
            "id",
            "type",
            "titulo",
            "descricao",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "published",
            "local",
            "data",
            "contacto",
            "recompensa",
            "devolucao",
            "onde",
            "imagem",
            "created_at",
        ]
        extra_kwargs = {
            "type": {"required": False},
            "titulo": {"required": False, "allow_blank": True},
            "descricao": {"required": False, "allow_blank": True},
            "local": {"required": False, "allow_blank": True},
            "data": {"required": False, "allow_blank": True},
            "contacto": {"required": False, "allow_blank": True},
            "onde": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        validated_data["type"] = validated_data.get("type") or "perdido"
        validated_data["titulo"] = self.text_or_default(
            validated_data.get("titulo"), "Objeto"
        )
        validated_data["descricao"] = self.text_or_default(
            validated_data.get("descricao"), "Sem descrição informada"
        )
        validated_data["local"] = self.text_or_default(
            validated_data.get("local"), "Não informado"
        )
        validated_data["data"] = self.text_or_default(
            validated_data.get("data"), "Não informada"
        )
        validated_data["contacto"] = self.text_or_default(
            validated_data.get("contacto"), "Não informado"
        )
        validated_data["onde"] = self.text_or_default(
            validated_data.get("onde"), "Não informado"
        )
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        for field, current in {
            "titulo": instance.titulo,
            "descricao": instance.descricao,
            "local": instance.local,
            "data": instance.data,
            "contacto": instance.contacto,
            "onde": instance.onde,
        }.items():
            if field in validated_data:
                validated_data[field] = self.text_or_default(
                    validated_data.get(field),
                    current,
                )
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class MonografiaSerializer(CategoryAwareSerializerMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()

    class Meta:
        model = Monografia
        fields = [
            "id",
            "titulo",
            "descricao",
            "imagem",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "published",
            "autor",
            "nota",
            "area",
            "file_url",
            "created_at",
        ]
        extra_kwargs = {
            "titulo": {"required": False, "allow_blank": True},
            "autor": {"required": False, "allow_blank": True},
            "nota": {"required": False},
            "area": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        titulo = self.text_or_default(validated_data.get("titulo"), "Monografia")
        validated_data["titulo"] = titulo
        validated_data["autor"] = self.text_or_default(
            validated_data.get("autor"), "Não informado"
        )
        validated_data["nota"] = validated_data.get("nota") or 0
        validated_data["area"] = self.text_or_default(
            validated_data.get("area"), "Não informada"
        )
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        validated_data, resolved_tags = self.resolve_category(validated_data)
        for field, current in {
            "titulo": instance.titulo,
            "autor": instance.autor,
            "area": instance.area,
        }.items():
            if field in validated_data:
                validated_data[field] = self.text_or_default(
                    validated_data.get(field),
                    current,
                )
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class TutorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tutor
        fields = "__all__"
