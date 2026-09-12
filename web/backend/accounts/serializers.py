import re

from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import (
    Activity,
    Aluguel,
    Categoria,
    Explicacao,
    Instituicao,
    Licenca,
    Localizacao,
    Publicacao,
    School,
    Tag,
    Venda,
)

User = get_user_model()

DEFAULT_CATEGORY_NAMES = [
    "Tecnologia",
    "Livros",
    "Material Escolar",
    "Académico",
    "Competições",
    "Tutoria",
    "Perdidos e Achados",
    "Inquéritos",
    "Outros",
]


def ensure_default_categories():
    for name in DEFAULT_CATEGORY_NAMES:
        Categoria.objects.get_or_create(name=name)


def get_default_publication_user():
    user = User.objects.order_by("id").first()
    if user:
        return user

    school, _ = School.objects.get_or_create(nome="LiciSchool")
    return User.objects.create_user(
        username="sistema",
        email="sistema@lici.local",
        password="Sistema123!",
        role="admin",
        workerNumber="Ad000001",
        school=school,
    )


def resolve_category(value):
    if value in (None, ""):
        return None

    ensure_default_categories()

    if isinstance(value, Categoria):
        return value

    if isinstance(value, int) or (isinstance(value, str) and value.isdigit()):
        return Categoria.objects.filter(pk=int(value)).first()

    category, _ = Categoria.objects.get_or_create(name=str(value).strip())
    return category


def resolve_tags(value):
    if value in (None, ""):
        return []

    if isinstance(value, (list, tuple, set)):
        raw_names = [str(item).strip() for item in value]
    else:
        raw_names = re.split(r"[,;\n]", str(value))

    resolved_tags = []
    seen = set()
    for raw_name in raw_names:
        cleaned_name = str(raw_name).strip()
        normalized_name = cleaned_name.lower()
        if not cleaned_name or normalized_name in seen:
            continue
        seen.add(normalized_name)
        tag = Tag.objects.filter(name__iexact=cleaned_name).first()
        if not tag:
            tag = Tag.objects.create(name=cleaned_name)
        resolved_tags.append(tag)

    return resolved_tags


def build_simple_location(address_text):
    if not address_text:
        return None

    cleaned = str(address_text).strip()
    if not cleaned:
        return None

    return Localizacao.objects.create(
        provincia="Não informado",
        municipio="Não informado",
        endereco=cleaned,
    )


class SchoolSerializer(serializers.ModelSerializer):
    class Meta:
        model = School
        fields = ["id", "nome"]


class LicencaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Licenca
        fields = [
            "id",
            "instituicao",
            "codigo",
            "plano",
            "data_inicio",
            "data_fim",
            "ativa",
            "valida",
        ]
        read_only_fields = ["codigo", "valida"]


class InstituicaoSerializer(serializers.ModelSerializer):
    licenca = LicencaSerializer(read_only=True)

    class Meta:
        model = Instituicao
        fields = ["id", "nome", "email", "telefone", "licenca"]


def resolve_school_name(value):
    if value in (None, ""):
        return None

    cleaned_school = str(value).strip()
    if not cleaned_school:
        return None

    school_obj = School.objects.filter(nome__iexact=cleaned_school).first()
    if not school_obj:
        school_obj = School.objects.create(nome=cleaned_school)
    return school_obj


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    school = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    school_nome = serializers.CharField(source="school.nome", read_only=True)
    telefone = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    curso = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    descricao = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    remove_foto_perfil = serializers.BooleanField(write_only=True, required=False)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "studentNumber",
            "workerNumber",
            "school",
            "email",
            "password",
            "role",
            "telefone",
            "curso",
            "descricao",
            "foto_perfil",
            "remove_foto_perfil",
            "is_tutor",
            "anoTutoria",
            "school_nome",
            "instituicao",
            "is_deleted",
            "deleted_at",
        ]
        extra_kwargs = {
            "password": {"write_only": True},
            "studentNumber": {"required": False},
            "workerNumber": {"required": False},
            "is_tutor": {"required": False},
            "anoTutoria": {"required": False},
            "school": {"required": False},
            "instituicao": {"required": False},
            "foto_perfil": {"required": False},
        }

    def create(self, validated_data):
        password = validated_data.pop("password", None)
        if not password:
            raise serializers.ValidationError(
                {"password": "A palavra-passe é obrigatória."}
            )

        school_data = validated_data.pop("school", None)
        school_obj = resolve_school_name(school_data)
        if school_obj:
            validated_data["school"] = school_obj

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=password,
            **{
                k: v
                for k, v in validated_data.items()
                if k not in {"username", "email"}
            },
        )
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop("password", None)
        school_data = validated_data.pop("school", None)
        remove_foto_perfil = validated_data.pop("remove_foto_perfil", False)

        if school_data is not None:
            instance.school = resolve_school_name(school_data)

        if remove_foto_perfil:
            if instance.foto_perfil:
                instance.foto_perfil.delete(save=False)
            instance.foto_perfil = None

        if (
            validated_data.get("is_tutor") is False
            and "anoTutoria" not in validated_data
        ):
            validated_data["anoTutoria"] = None

        for field, value in validated_data.items():
            setattr(instance, field, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance

    def validate(self, attrs):
        role = attrs.get("role") or getattr(self.instance, "role", None)
        current_student = getattr(self.instance, "studentNumber", None)
        current_worker = getattr(self.instance, "workerNumber", None)
        student = attrs.get("studentNumber", current_student)
        worker = attrs.get("workerNumber", current_worker)
        should_validate_student = (
            self.instance is None or "studentNumber" in attrs or "role" in attrs
        )
        should_validate_worker = (
            self.instance is None or "workerNumber" in attrs or "role" in attrs
        )

        if role == "student" and should_validate_student:
            if not student or not re.match(r"^\d{6}$", student):
                raise serializers.ValidationError(
                    {"studentNumber": "Use apenas 6 números. Ex: 111111"}
                )

        elif role == "teacher" and should_validate_worker:
            if not worker or not re.match(r"^Pr\d{6}$", worker):
                raise serializers.ValidationError(
                    {"workerNumber": "Formato válido: Pr111111"}
                )

        elif role == "admin" and should_validate_worker:
            if not worker or not re.match(r"^Ad\d{6}$", worker):
                raise serializers.ValidationError(
                    {"workerNumber": "Formato válido: Ad111111"}
                )

        return attrs


class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ["id", "name", "description", "created_at"]


class PublicationSerializer(serializers.ModelSerializer):
    autor = serializers.CharField(source="utilizador.username", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tipo = serializers.SerializerMethodField()
    tag_names = serializers.SerializerMethodField()

    class Meta:
        model = Publicacao
        fields = [
            "id",
            "titulo",
            "imagem",
            "descricao",
            "categoria",
            "categoria_nome",
            "autor",
            "created_at",
            "updated_at",
            "published",
            "tipo",
            "tag_names",
        ]

    def get_tipo(self, obj):
        return obj.__class__.__name__

    def get_tag_names(self, obj):
        return [tag.name for tag in obj.tags.all()]


class LocalizacaoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Localizacao
        fields = [
            "id",
            "provincia",
            "municipio",
            "endereco",
            "latitude",
            "longitude",
        ]


class PublicationMutationMixin:
    def attach_publication_defaults(self, validated_data):
        category_value = validated_data.pop("categoria", serializers.empty)
        resolved_tags = self.extract_tags(validated_data)

        if category_value is not serializers.empty:
            validated_data["categoria"] = resolve_category(category_value)
        elif self.instance is None:
            validated_data.setdefault("categoria", None)

        request = self.context.get("request")
        if request and getattr(request, "user", None) and request.user.is_authenticated:
            validated_data.setdefault("utilizador", request.user)
        else:
            validated_data.setdefault("utilizador", get_default_publication_user())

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
        return [tag.name for tag in obj.tags.all()]

    @staticmethod
    def text_or_default(value, default):
        if value in (None, ""):
            return default
        return value


class VendaSerializer(PublicationMutationMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()
    autor = serializers.CharField(source="utilizador.username", read_only=True)
    local_venda = LocalizacaoSerializer(read_only=True)
    local_venda_id = serializers.PrimaryKeyRelatedField(
        queryset=Localizacao.objects.all(),
        source="local_venda",
        write_only=True,
        required=False,
        allow_null=True,
    )
    local_venda_text = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        allow_null=True,
    )

    class Meta:
        model = Venda
        fields = [
            "id",
            "titulo",
            "imagem",
            "descricao",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "autor",
            "published",
            "nome_produto",
            "preco",
            "local_venda",
            "local_venda_id",
            "local_venda_text",
            "possui_entrega",
            "contacto",
            "status",
            "created_at",
            "updated_at",
        ]
        extra_kwargs = {
            "titulo": {"required": False, "allow_blank": True},
            "nome_produto": {"required": False, "allow_blank": True},
            "preco": {"required": False},
            "contacto": {"required": False, "allow_blank": True},
            "status": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        location_text = validated_data.pop("local_venda_text", None)
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        titulo = self.text_or_default(
            validated_data.get("titulo"),
            validated_data.get("nome_produto") or "Venda",
        )
        validated_data["titulo"] = titulo
        validated_data["nome_produto"] = self.text_or_default(
            validated_data.get("nome_produto"),
            titulo,
        )
        validated_data["preco"] = validated_data.get("preco") or 0
        validated_data["contacto"] = self.text_or_default(
            validated_data.get("contacto"),
            "Não informado",
        )
        validated_data["status"] = self.text_or_default(
            validated_data.get("status"),
            "Disponível",
        )
        if not validated_data.get("local_venda") and location_text:
            validated_data["local_venda"] = build_simple_location(location_text)
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        location_text = validated_data.pop("local_venda_text", None)
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        if "titulo" in validated_data:
            validated_data["titulo"] = self.text_or_default(
                validated_data.get("titulo"),
                instance.titulo,
            )
        if "nome_produto" in validated_data:
            validated_data["nome_produto"] = self.text_or_default(
                validated_data.get("nome_produto"),
                instance.nome_produto,
            )
        if "contacto" in validated_data:
            validated_data["contacto"] = self.text_or_default(
                validated_data.get("contacto"),
                instance.contacto,
            )
        if "status" in validated_data:
            validated_data["status"] = self.text_or_default(
                validated_data.get("status"),
                instance.status,
            )
        if location_text:
            validated_data["local_venda"] = build_simple_location(location_text)
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class AluguelSerializer(PublicationMutationMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()
    autor = serializers.CharField(source="utilizador.username", read_only=True)
    local_aluguel = LocalizacaoSerializer(read_only=True)
    local_aluguel_id = serializers.PrimaryKeyRelatedField(
        queryset=Localizacao.objects.all(),
        source="local_aluguel",
        write_only=True,
        required=False,
        allow_null=True,
    )
    local_aluguel_text = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        allow_null=True,
    )

    class Meta:
        model = Aluguel
        fields = [
            "id",
            "titulo",
            "imagem",
            "descricao",
            "categoria",
            "categoria_id",
            "categoria_nome",
            "tags",
            "tag_names",
            "autor",
            "published",
            "nome_produto",
            "preco_dia",
            "local_aluguel",
            "local_aluguel_id",
            "local_aluguel_text",
            "possui_entrega",
            "contacto",
            "disponivel",
            "created_at",
            "updated_at",
        ]
        extra_kwargs = {
            "titulo": {"required": False, "allow_blank": True},
            "nome_produto": {"required": False, "allow_blank": True},
            "preco_dia": {"required": False},
            "contacto": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        location_text = validated_data.pop("local_aluguel_text", None)
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        titulo = self.text_or_default(
            validated_data.get("titulo"),
            validated_data.get("nome_produto") or "Aluguel",
        )
        validated_data["titulo"] = titulo
        validated_data["nome_produto"] = self.text_or_default(
            validated_data.get("nome_produto"),
            titulo,
        )
        validated_data["preco_dia"] = validated_data.get("preco_dia") or 0
        validated_data["contacto"] = self.text_or_default(
            validated_data.get("contacto"),
            "Não informado",
        )
        if not validated_data.get("local_aluguel") and location_text:
            validated_data["local_aluguel"] = build_simple_location(location_text)
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        location_text = validated_data.pop("local_aluguel_text", None)
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        if "titulo" in validated_data:
            validated_data["titulo"] = self.text_or_default(
                validated_data.get("titulo"),
                instance.titulo,
            )
        if "nome_produto" in validated_data:
            validated_data["nome_produto"] = self.text_or_default(
                validated_data.get("nome_produto"),
                instance.nome_produto,
            )
        if "contacto" in validated_data:
            validated_data["contacto"] = self.text_or_default(
                validated_data.get("contacto"),
                instance.contacto,
            )
        if location_text:
            validated_data["local_aluguel"] = build_simple_location(location_text)
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class ExplicacaoSerializer(PublicationMutationMixin, serializers.ModelSerializer):
    categoria = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    categoria_id = serializers.IntegerField(source="categoria.id", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.name", read_only=True)
    tags = serializers.CharField(
        write_only=True, required=False, allow_blank=True, allow_null=True
    )
    tag_names = serializers.SerializerMethodField()
    autor = serializers.CharField(source="utilizador.username", read_only=True)
    localizacao = LocalizacaoSerializer(read_only=True)
    localizacao_id = serializers.PrimaryKeyRelatedField(
        queryset=Localizacao.objects.all(),
        source="localizacao",
        write_only=True,
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Explicacao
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
            "autor",
            "published",
            "disciplina",
            "explicador",
            "horario",
            "vagas",
            "nivel",
            "localizacao",
            "localizacao_id",
            "created_at",
            "updated_at",
        ]
        extra_kwargs = {
            "titulo": {"required": False, "allow_blank": True},
            "disciplina": {"required": False, "allow_blank": True},
            "explicador": {"required": False, "allow_blank": True},
            "horario": {"required": False, "allow_blank": True},
            "vagas": {"required": False},
            "nivel": {"required": False, "allow_blank": True},
        }

    def create(self, validated_data):
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        titulo = self.text_or_default(
            validated_data.get("titulo"),
            validated_data.get("disciplina") or "Explicação",
        )
        request = self.context.get("request")
        autor_default = "A definir"
        if request and getattr(request, "user", None) and request.user.is_authenticated:
            autor_default = request.user.username
        validated_data["titulo"] = titulo
        validated_data["disciplina"] = self.text_or_default(
            validated_data.get("disciplina"),
            titulo,
        )
        validated_data["explicador"] = self.text_or_default(
            validated_data.get("explicador"),
            autor_default,
        )
        validated_data["horario"] = self.text_or_default(
            validated_data.get("horario"),
            "A combinar",
        )
        validated_data["vagas"] = validated_data.get("vagas") or 0
        validated_data["nivel"] = self.text_or_default(
            validated_data.get("nivel"),
            "Não informado",
        )
        instance = super().create(validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance

    def update(self, instance, validated_data):
        validated_data, resolved_tags = self.attach_publication_defaults(validated_data)
        if "titulo" in validated_data:
            validated_data["titulo"] = self.text_or_default(
                validated_data.get("titulo"),
                instance.titulo,
            )
        if "disciplina" in validated_data:
            validated_data["disciplina"] = self.text_or_default(
                validated_data.get("disciplina"),
                instance.disciplina,
            )
        if "explicador" in validated_data:
            validated_data["explicador"] = self.text_or_default(
                validated_data.get("explicador"),
                instance.explicador,
            )
        if "horario" in validated_data:
            validated_data["horario"] = self.text_or_default(
                validated_data.get("horario"),
                instance.horario,
            )
        if "nivel" in validated_data:
            validated_data["nivel"] = self.text_or_default(
                validated_data.get("nivel"),
                instance.nivel,
            )
        instance = super().update(instance, validated_data)
        self.apply_tags(instance, resolved_tags)
        return instance


class DashboardUserSerializer(serializers.ModelSerializer):
    school_nome = serializers.CharField(source="school.nome", read_only=True)
    instituicao_nome = serializers.CharField(
        source="instituicao.nome", read_only=True
    )

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "role",
            "studentNumber",
            "workerNumber",
            "telefone",
            "curso",
            "descricao",
            "foto_perfil",
            "school",
            "school_nome",
            "instituicao",
            "instituicao_nome",
            "is_tutor",
            "anoTutoria",
            "is_deleted",
            "deleted_at",
        ]


class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = "__all__"
