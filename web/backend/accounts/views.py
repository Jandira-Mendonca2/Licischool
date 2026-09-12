import random
from datetime import timedelta
from decimal import Decimal

# from .models import CustomUser
from api.models import Competition, Inquerito, LostFoundItem, Monografia

# from django.contrib.auth.models import User
from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.db.models import Q
from django.utils import timezone

# from .serializers import (
#     UserSerializer,
#     PublicationSerializer,
#     ExplicacaoSerializer,
#     LocalizacaoSerializer
#     )
# from .serializers import VendaSerializer
from rest_framework import filters, generics, status, viewsets

# from rest_framework import viewsets
# from django.contrib.auth import authenticate
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from accounts.permissions import IsAdmin

from .models import (
    OTP,
    Activity,
    Aluguel,
    Categoria,
    CustomUser,
    Explicacao,
    Instituicao,
    Licenca,
    Localizacao,
    Publicacao,
    School,
    Venda,
)
from .serializers import (
    ActivitySerializer,
    AluguelSerializer,
    CategoriaSerializer,
    DashboardUserSerializer,
    ExplicacaoSerializer,
    InstituicaoSerializer,
    LicencaSerializer,
    LocalizacaoSerializer,
    PublicationSerializer,
    SchoolSerializer,
    UserSerializer,
    VendaSerializer,
    ensure_default_categories,
    resolve_category,
    resolve_tags,
)

User = get_user_model()


def filter_por_instituicao(request, queryset):
    instituicao = getattr(request.user, "instituicao", None)
    if instituicao:
        return queryset.filter(instituicao=instituicao)
    return queryset


def generate_otp():
    return str(random.randint(100000, 999999))


def log_activity(action):
    Activity.objects.create(action=action)


class RegisterView(generics.CreateAPIView):
    User = get_user_model()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        user = serializer.save()
        log_activity(
            f"Novo utilizador registado: {user.username} ({user.get_role_display()})"
        )


class ADRegisterView(generics.CreateAPIView):
    User = get_user_model()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]


# class LoginView(APIView):
#     def post(self, request):
#         studentNumber = request.data.get("studentNumber")
#         password = request.data.get("password")

#         User = get_user_model()
#         try:
#             user = User.objects.get(studentNumber=studentNumber)
#             if user.check_password(password):
#                 return Response({"message": "Login feito com sucesso"})
#         except User.DoesNotExist:
#             pass


#         return Response({"error": "Credenciais inválidas"}, status=400)
# Create your views here.
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        login = request.data.get("login")
        password = request.data.get("password")

        if not login or not password:
            return Response({"error": "Campos obrigatórios"}, status=400)

        # User = get_user_model()

        try:
            user = User.objects.filter(is_deleted=False).get(
                Q(studentNumber=login) | Q(workerNumber=login) | Q(email=login)
            )

            if not user.check_password(password):
                return Response({"error": "Credenciais inválidas"}, status=400)

            code = generate_otp()

            OTP.objects.create(
                user=user, code=code, expires_at=timezone.now() + timedelta(minutes=5)
            )

            print(f"OTP para {user.email}: {code}")

            try:
                send_mail(
                    "Código OTP - LiciSchool",
                    f"O seu código de verificação OTP é: {code}\n\nEste código expira em 5 minutos.",
                    settings.DEFAULT_FROM_EMAIL,
                    [user.email],
                    fail_silently=False,
                )
            except Exception:
                pass

            return Response({"requires_otp": True, "user_id": user.id})

        except User.DoesNotExist:
            return Response({"error": "Utilizador não encontrado"}, status=400)


# class LoginView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         studentNumber = request.data.get("studentNumber")
#         password = request.data.get("password")

#         User = get_user_model()

#         try:
#             user = User.objects.get(studentNumber=studentNumber)

#             if not user.check_password(password):
#                 return Response({"error": "Credenciais inválidas"}, status=400)

#             # 🔐 gerar OTP
#             code = generate_otp()

#             OTP.objects.create(
#                 user=user,
#                 code=code,
#                 expires_at=timezone.now() + timedelta(minutes=5)
#             )

#             # (opcional) enviar email
#             print("OTP gerado:", code)

#             return Response({
#                 "requires_otp": True,
#                 "user_id": user.id
#             })

#         except User.DoesNotExist:
#             return Response({"error": "Utilizador não encontrado"}, status=400)


class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        user_id = request.data.get("user_id")
        code = request.data.get("code")

        try:
            otp = OTP.objects.filter(user_id=user_id, code=code, is_used=False).latest(
                "created_at"
            )

            if not otp.is_valid():
                return Response({"error": "OTP expirado"}, status=400)

            otp.is_used = True
            otp.save()

            user = otp.user
            refresh = RefreshToken.for_user(user)

            licenca_data = None
            if user.instituicao:
                try:
                    licenca = user.instituicao.licenca
                    licenca_data = {
                        "instituicao": user.instituicao.nome,
                        "ativa": licenca.ativa,
                        "expira_em": licenca.data_fim.isoformat(),
                        "plano": licenca.plano,
                    }
                except Exception:
                    pass

            return Response(
                {
                    "message": "OTP verificado com sucesso",
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                    "role": user.role,
                    "licenca": licenca_data,
                }
            )

        except OTP.DoesNotExist:
            return Response({"error": "OTP inválido"}, status=400)


# class DashboardStatsView(APIView):

#     def get(self, request):

#         return Response({
#             "students": User.objects.filter(role="student").count(),
#             "teachers": User.objects.filter(role="teacher").count(),
#             "tutors": User.objects.filter(
#                 role="teacher",
#                 is_tutor=True
#             ).count(),
#             "admins": User.objects.filter(role="admin").count()
#         })

# class DashboardStatsView(APIView):

#     def get(self, request):

#         return Response({

#             "students":
#             User.objects.filter(
#                 role="student"
#             ).count(),

#             "teachers":
#             User.objects.filter(
#                 role="teacher"
#             ).count(),

#             "tutors":
#             User.objects.filter(
#                 role="teacher",
#                 is_tutor=True
#             ).count(),

#             "admins":
#             User.objects.filter(
#                 role="admin"
#             ).count()

#         })


class DashboardUsersView(APIView):
    permission_classes = [IsAdmin]

    def get(self, request):

        User = get_user_model()

        users = User.objects.all()

        return Response(
            [
                {"id": u.id, "username": u.username, "email": u.email, "role": u.role}
                for u in users
            ]
        )


class DashboardStatsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        instituicao = getattr(request.user, "instituicao", None)

        def ucount(**kw):
            qs = User.objects.filter(is_deleted=False, **kw)
            if instituicao:
                qs = qs.filter(instituicao=instituicao)
            return qs.count()

        def pcount(model, **kw):
            qs = model.objects.filter(is_deleted=False, **kw)
            if instituicao and issubclass(model, Publicacao):
                user_ids = User.objects.filter(
                    instituicao=instituicao, is_deleted=False
                ).values_list("id", flat=True)
                qs = qs.filter(utilizador_id__in=list(user_ids))
            return qs.count()

        return Response(
            {
                "students": ucount(role="student"),
                "teachers": ucount(role="teacher"),
                "admins": ucount(role="admin"),
                "tutors": ucount(role="teacher", is_tutor=True),
                "publications": (
                    pcount(Publicacao)
                    + Competition.objects.filter(is_deleted=False).count()
                    + Inquerito.objects.filter(is_deleted=False).count()
                    + LostFoundItem.objects.filter(is_deleted=False).count()
                    + Monografia.objects.filter(is_deleted=False).count()
                ),
                "explicacoes": pcount(Explicacao),
                "vendas": pcount(Venda),
                "alugueis": pcount(Aluguel),
                "competicoes": Competition.objects.filter(is_deleted=False).count(),
                "inqueritos": Inquerito.objects.filter(is_deleted=False).count(),
                "perdidos_achados": LostFoundItem.objects.filter(
                    is_deleted=False
                ).count(),
                "monografias": Monografia.objects.filter(is_deleted=False).count(),
            }
        )


#         })


class RecentPublicationsView(APIView):
    def get(self, request):

        publicacoes = Publicacao.objects.filter(is_deleted=False).order_by(
            "-created_at"
        )[:10]

        serializer = PublicationSerializer(publicacoes, many=True)

        return Response(serializer.data)


class RecentUsersView(APIView):
    def get(self, request):
        users = filter_por_instituicao(
            request, User.objects.filter(is_deleted=False)
        ).order_by("-date_joined")[:10]

        return Response(
            [
                {"id": u.id, "username": u.username, "role": u.role, "email": u.email}
                for u in users
            ]
        )


class StudentListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        qs = filter_por_instituicao(
            request, User.objects.filter(role="student", is_deleted=False)
        )
        serializer = DashboardUserSerializer(qs, many=True)
        return Response(serializer.data)


class TeacherListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        qs = filter_por_instituicao(
            request, User.objects.filter(role="teacher", is_deleted=False)
        )
        serializer = DashboardUserSerializer(qs, many=True)
        return Response(serializer.data)


class AdminListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        qs = filter_por_instituicao(
            request, User.objects.filter(role="admin", is_deleted=False)
        )
        serializer = DashboardUserSerializer(qs, many=True)
        return Response(serializer.data)


class DeleteUserView(APIView):
    permission_classes = [AllowAny]

    def delete(self, request, pk):
        user = User.objects.filter(id=pk, is_deleted=False).first()
        if not user:
            return Response({"error": "Utilizador não encontrado"}, status=404)

        user.is_deleted = True
        user.deleted_at = timezone.now()
        user.is_active = False
        user.save(update_fields=["is_deleted", "deleted_at", "is_active"])

        log_activity(f"Utilizador removido: {user.username}")
        return Response({"message": "Utilizador removido com sucesso."})


class ActivityListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):

        activities = Activity.objects.all().order_by("-created_at")[:10]

        serializer = ActivitySerializer(activities, many=True)

        return Response(serializer.data)


class UserListAPIView(generics.ListAPIView):
    serializer_class = DashboardUserSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["username", "email", "role", "school_nome", "studentNumber", "workerNumber"]

    def get_queryset(self):
        qs = CustomUser.objects.filter(is_deleted=False).order_by("-date_joined")
        return filter_por_instituicao(self.request, qs)


class DeletedUserListAPIView(generics.ListAPIView):
    serializer_class = DashboardUserSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["username", "email", "role", "school_nome", "studentNumber", "workerNumber"]

    def get_queryset(self):
        qs = CustomUser.objects.filter(is_deleted=True).order_by("-deleted_at")
        return filter_por_instituicao(self.request, qs)


class UserRestoreAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, pk):
        user = CustomUser.objects.filter(pk=pk, is_deleted=True).first()
        if not user:
            return Response(
                {"error": "Utilizador excluído não encontrado."}, status=404
            )

        user.is_deleted = False
        user.deleted_at = None
        user.is_active = True
        user.save(update_fields=["is_deleted", "deleted_at", "is_active"])
        log_activity(f"Utilizador restaurado: {user.username}")
        return Response({"message": "Utilizador restaurado com sucesso."})


class UserDetailUpdateAPIView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = CustomUser.objects.filter(is_deleted=False)
        return filter_por_instituicao(self.request, qs)

    def patch(self, request, *args, **kwargs):
        kwargs["partial"] = True
        return self.partial_update(request, *args, **kwargs)


# class PublicationListCreateView(
#     generics.ListCreateAPIView
# ):


#     queryset = Publicacao.objects.all().order_by("-created_at")

#     serializer_class = PublicationSerializer


class PublicationListCreateView(APIView):
    permission_classes = [AllowAny]

    @staticmethod
    def _image_url(file_field):
        if not file_field:
            return None
        try:
            return file_field.url
        except Exception:
            return None

    @staticmethod
    def _as_text(value):
        if value in (None, ""):
            return ""
        if isinstance(value, Decimal):
            if value == value.to_integral():
                return str(int(value))
            return format(value, "f")
        return str(value)

    def _base_item(
        self,
        *,
        obj,
        tipo,
        tipo_label,
        titulo,
        descricao="",
        categoria_nome=None,
        autor=None,
        published=True,
        imagem=None,
        subtitulo="",
        tags=None,
        link="/dashboard/publicacoes",
    ):
        created_at = getattr(obj, "created_at", None)
        deleted_at = getattr(obj, "deleted_at", None)
        return {
            "id": f"{tipo}-{obj.id}",
            "resource_id": obj.id,
            "tipo": tipo,
            "tipo_label": tipo_label,
            "titulo": titulo,
            "descricao": descricao or "",
            "categoria_id": getattr(getattr(obj, "categoria", None), "id", None),
            "categoria_nome": categoria_nome,
            "autor": autor or "Sistema",
            "published": bool(published),
            "imagem": imagem,
            "subtitulo": subtitulo,
            "tags": tags or [],
            "created_at": created_at.isoformat() if created_at else None,
            "deleted_at": deleted_at.isoformat() if deleted_at else None,
            "is_deleted": bool(getattr(obj, "is_deleted", False)),
            "_created_at_sort": created_at,
            "link": link,
        }

    def get(self, request):
        search = (request.query_params.get("q") or "").strip().lower()
        tipo_filtro = (request.query_params.get("tipo") or "").strip().lower()
        published_param = request.query_params.get("published")
        scope = (request.query_params.get("scope") or "active").strip().lower()
        deleted_only = scope == "deleted"

        instituicao = getattr(request.user, "instituicao", None)
        inst_user_ids = None
        if instituicao:
            inst_user_ids = list(
                User.objects.filter(
                    instituicao=instituicao, is_deleted=False
                ).values_list("id", flat=True)
            )

        items = []

        pub_qs = Publicacao.objects.select_related("utilizador", "categoria").prefetch_related("tags")
        if inst_user_ids is not None:
            pub_qs = pub_qs.filter(utilizador_id__in=inst_user_ids)
        for obj in pub_qs.filter(is_deleted=deleted_only):
            tipo_model = obj.__class__.__name__.lower()
            tipo = {
                "explicacao": "explicacao",
                "venda": "venda",
                "aluguel": "aluguel",
            }.get(tipo_model, "publicacao")
            tipo_label = {
                "explicacao": "Explicação",
                "venda": "Venda",
                "aluguel": "Aluguel",
                "publicacao": "Publicação",
            }[tipo]
            titulo = (
                getattr(obj, "titulo", None)
                or getattr(obj, "nome_produto", None)
                or "Sem título"
            )
            subtitulo = ""
            if tipo == "explicacao":
                subtitulo = f"{obj.disciplina} • {obj.explicador}"
            elif tipo == "venda":
                subtitulo = f"{self._as_text(obj.preco)} Kz • {obj.status}"
            elif tipo == "aluguel":
                disponibilidade = "Disponível" if obj.disponivel else "Indisponível"
                subtitulo = f"{self._as_text(obj.preco_dia)} Kz/dia • {disponibilidade}"

            items.append(
                self._base_item(
                    obj=obj,
                    tipo=tipo,
                    tipo_label=tipo_label,
                    titulo=titulo,
                    descricao=getattr(obj, "descricao", ""),
                    categoria_nome=getattr(
                        getattr(obj, "categoria", None), "name", None
                    ),
                    autor=getattr(getattr(obj, "utilizador", None), "username", None),
                    published=getattr(obj, "published", True),
                    imagem=self._image_url(getattr(obj, "imagem", None)),
                    subtitulo=subtitulo,
                    tags=[tag.name for tag in obj.tags.all()],
                    link={
                        "explicacao": "/explicacoes",
                        "venda": "/venda",
                        "aluguel": "/aluguel",
                    }.get(tipo, "/dashboard/publicacoes"),
                )
            )

        for obj in (
            Competition.objects.select_related("categoria")
            .prefetch_related("tags")
            .filter(is_deleted=deleted_only)
        ):
            items.append(
                self._base_item(
                    obj=obj,
                    tipo="competicao",
                    tipo_label="Competição",
                    titulo=obj.title,
                    descricao=obj.descricao,
                    categoria_nome=getattr(
                        getattr(obj, "categoria", None), "name", None
                    ),
                    published=obj.published,
                    imagem=self._image_url(obj.imagem),
                    subtitulo=f"{obj.tema} • {obj.premio}",
                    tags=[tag.name for tag in obj.tags.all()],
                    link="/competicoes",
                )
            )

        for obj in (
            Inquerito.objects.select_related("categoria")
            .prefetch_related("tags")
            .filter(is_deleted=deleted_only)
        ):
            items.append(
                self._base_item(
                    obj=obj,
                    tipo="inquerito",
                    tipo_label="Inquérito",
                    titulo=obj.question,
                    descricao=obj.description,
                    categoria_nome=getattr(
                        getattr(obj, "categoria", None), "name", None
                    ),
                    published=obj.published,
                    imagem=self._image_url(obj.imagem),
                    subtitulo=f"{obj.votes1 + obj.votes2 + obj.votes3 + obj.votes4} votos",
                    tags=[tag.name for tag in obj.tags.all()],
                    link="/inqueritos",
                )
            )

        for obj in (
            LostFoundItem.objects.select_related("categoria")
            .prefetch_related("tags")
            .filter(is_deleted=deleted_only)
        ):
            items.append(
                self._base_item(
                    obj=obj,
                    tipo="perdidos-achados",
                    tipo_label="Perdidos e Achados",
                    titulo=obj.titulo,
                    descricao=obj.descricao,
                    categoria_nome=getattr(
                        getattr(obj, "categoria", None), "name", None
                    ),
                    published=obj.published,
                    imagem=self._image_url(obj.imagem),
                    subtitulo=f"{obj.get_type_display()} • {obj.local}",
                    tags=[tag.name for tag in obj.tags.all()],
                    link="/perdidosAchados",
                )
            )

        for obj in (
            Monografia.objects.select_related("categoria")
            .prefetch_related("tags")
            .filter(is_deleted=deleted_only)
        ):
            items.append(
                self._base_item(
                    obj=obj,
                    tipo="monografia",
                    tipo_label="Monografia",
                    titulo=obj.titulo,
                    descricao=obj.descricao,
                    categoria_nome=getattr(
                        getattr(obj, "categoria", None), "name", None
                    ),
                    published=obj.published,
                    imagem=self._image_url(obj.imagem),
                    subtitulo=f"{obj.autor} • {obj.area}",
                    tags=[tag.name for tag in obj.tags.all()],
                    link="/tutoria",
                )
            )

        if published_param is not None:
            published_filter = str(published_param).lower() in {
                "1",
                "true",
                "sim",
                "yes",
            }
            items = [item for item in items if item["published"] is published_filter]

        if tipo_filtro:
            items = [item for item in items if item["tipo"] == tipo_filtro]

        if search:

            def matches(item):
                searchable = " ".join(
                    [
                        item.get("titulo") or "",
                        item.get("descricao") or "",
                        item.get("categoria_nome") or "",
                        item.get("tipo_label") or "",
                        item.get("subtitulo") or "",
                        item.get("autor") or "",
                        " ".join(item.get("tags") or []),
                    ]
                ).lower()
                return search in searchable

            items = [item for item in items if matches(item)]

        items.sort(
            key=lambda item: item.get("_created_at_sort") or timezone.now(),
            reverse=True,
        )

        for item in items:
            item.pop("_created_at_sort", None)

        return Response(items)


class PublicationDetailUpdateView(APIView):
    permission_classes = [AllowAny]

    MODEL_CONFIG = {
        "publicacao": (Publicacao, "titulo", "descricao"),
        "explicacao": (Explicacao, "titulo", "descricao"),
        "venda": (Venda, "titulo", "descricao"),
        "aluguel": (Aluguel, "titulo", "descricao"),
        "competicao": (Competition, "title", "descricao"),
        "inquerito": (Inquerito, "question", "description"),
        "perdidos-achados": (LostFoundItem, "titulo", "descricao"),
        "monografia": (Monografia, "titulo", "descricao"),
    }

    @staticmethod
    def _parse_bool(value):
        if isinstance(value, bool):
            return value
        return str(value).strip().lower() in {"1", "true", "sim", "yes", "on"}

    def patch(self, request, tipo, pk):
        config = self.MODEL_CONFIG.get(tipo)
        if not config:
            return Response({"error": "Tipo de publicação inválido."}, status=400)

        model, title_field, description_field = config
        instance = model.objects.filter(pk=pk, is_deleted=False).first()
        if not instance:
            return Response({"error": "Publicação não encontrada."}, status=404)

        titulo = request.data.get("titulo")
        descricao = request.data.get("descricao")
        categoria = request.data.get("categoria")
        tags = request.data.get("tags")
        published = request.data.get("published")
        imagem = request.FILES.get("imagem")

        if titulo is not None:
            setattr(instance, title_field, titulo)
        if descricao is not None:
            setattr(instance, description_field, descricao)
        if categoria is not None:
            instance.categoria = resolve_category(categoria)
        if published is not None:
            instance.published = self._parse_bool(published)
        if imagem is not None:
            instance.imagem = imagem

        instance.save()
        if tags is not None and hasattr(instance, "tags"):
            instance.tags.set(resolve_tags(tags))
        return Response({"message": "Publicação atualizada com sucesso."})

    def delete(self, request, tipo, pk):
        config = self.MODEL_CONFIG.get(tipo)
        if not config:
            return Response({"error": "Tipo de publicação inválido."}, status=400)

        model, _, _ = config
        instance = model.objects.filter(pk=pk, is_deleted=False).first()
        if not instance:
            return Response({"error": "Publicação não encontrada."}, status=404)

        instance.is_deleted = True
        instance.deleted_at = timezone.now()
        instance.save(update_fields=["is_deleted", "deleted_at"])
        return Response({"message": "Publicação removida com sucesso."})


class PublicationRestoreAPIView(APIView):
    permission_classes = [AllowAny]
    MODEL_CONFIG = PublicationDetailUpdateView.MODEL_CONFIG

    def post(self, request, tipo, pk):
        config = self.MODEL_CONFIG.get(tipo)
        if not config:
            return Response({"error": "Tipo de publicação inválido."}, status=400)

        model, _, _ = config
        instance = model.objects.filter(pk=pk, is_deleted=True).first()
        if not instance:
            return Response(
                {"error": "Publicação excluída não encontrada."}, status=404
            )

        instance.is_deleted = False
        instance.deleted_at = None
        instance.save(update_fields=["is_deleted", "deleted_at"])
        return Response({"message": "Publicação restaurada com sucesso."})


class SoftDeleteModelViewSet(viewsets.ModelViewSet):
    def get_queryset(self):
        queryset = super().get_queryset()
        if hasattr(queryset.model, "is_deleted"):
            return queryset.filter(is_deleted=False)
        return queryset

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if hasattr(instance, "is_deleted"):
            instance.is_deleted = True
            instance.deleted_at = timezone.now()
            instance.save(update_fields=["is_deleted", "deleted_at"])
            return Response(status=status.HTTP_204_NO_CONTENT)
        return super().destroy(request, *args, **kwargs)


class SchoolViewSet(viewsets.ModelViewSet):
    queryset = School.objects.all().order_by("nome")
    serializer_class = SchoolSerializer
    permission_classes = [AllowAny]


class InstituicaoViewSet(viewsets.ModelViewSet):
    queryset = Instituicao.objects.all().order_by("nome")
    serializer_class = InstituicaoSerializer
    permission_classes = [AllowAny]


class LicencaViewSet(viewsets.ModelViewSet):
    queryset = Licenca.objects.select_related("instituicao").all().order_by("-data_fim")
    serializer_class = LicencaSerializer
    permission_classes = [AllowAny]


class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by("name")
    serializer_class = CategoriaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        ensure_default_categories()
        return super().get_queryset()


class LocalizacaoViewSet(viewsets.ModelViewSet):
    queryset = Localizacao.objects.all()
    serializer_class = LocalizacaoSerializer
    permission_classes = [AllowAny]


class ExplicacaoViewSet(SoftDeleteModelViewSet):
    queryset = Explicacao.objects.all().order_by("-created_at")
    serializer_class = ExplicacaoSerializer
    permission_classes = [AllowAny]


class VendaViewSet(SoftDeleteModelViewSet):
    queryset = Venda.objects.all().order_by("-created_at")
    serializer_class = VendaSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]

    search_fields = ["nome_produto", "titulo", "descricao"]


class AluguelViewSet(SoftDeleteModelViewSet):
    queryset = Aluguel.objects.all().order_by("-created_at")
    serializer_class = AluguelSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]

    search_fields = ["nome_produto", "titulo", "descricao"]

class DashboardChartsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        from django.db.models import Count

        users_qs = filter_por_instituicao(
            request, User.objects.filter(is_deleted=False)
        )
        users_por_role = (
            users_qs
            .values("role")
            .annotate(total=Count("id"))
            .order_by("role")
        )

        from api.models import Competition, Inquerito, LostFoundItem, Monografia

        publicacoes_por_categoria = []
        model_list = [
            (Competition, "title"),
            (Inquerito, "question"),
            (LostFoundItem, "titulo"),
            (Monografia, "titulo"),
        ]
        from accounts.models import Publicacao

        for model, _ in model_list + [(Publicacao, "titulo")]:
            for obj in (
                model.objects.filter(is_deleted=False)
                .select_related("categoria")
                .iterator()
            ):
                if hasattr(obj, "categoria") and obj.categoria:
                    publicacoes_por_categoria.append(obj.categoria.name)

        from collections import Counter

        categoria_counts = Counter(publicacoes_por_categoria)
        categorias_chart = [
            {"name": name, "value": count}
            for name, count in categoria_counts.most_common()
        ]

        return Response(
            {
                "users_by_role": list(users_por_role),
                "publications_by_category": categorias_chart,
            }
        )


class TutorProfileView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        if not request.user.is_authenticated:
            return Response({"error": "Autenticação necessária"}, status=401)
        tutor = Tutor.objects.filter(user=request.user).first()
        if not tutor:
            return Response({"error": "Perfil de tutor não encontrado"}, status=404)
        serializer = TutorSerializer(tutor)
        return Response(serializer.data)

    def patch(self, request):
        if not request.user.is_authenticated:
            return Response({"error": "Autenticação necessária"}, status=401)
        tutor = Tutor.objects.filter(user=request.user).first()
        if not tutor:
            return Response({"error": "Perfil de tutor não encontrado"}, status=404)
        serializer = TutorSerializer(tutor, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)


    #   class VerifyOTPView(APIView):
    # permission_classes = [AllowAny]

    # def post(self, request):

    #     user_id = request.data.get("user_id")
    #     code = request.data.get("code")

    #     print("OTP ENVIADO PELO FRONT:", code)

    #     try:
    #         otp = OTP.objects.filter(
    #             user_id=user_id,
    #             code=code,
    #             is_used=False
    #         ).latest("created_at")

    #         if not otp.is_valid():
    #             return Response({
    #                 "error": "OTP expirado"
    #             }, status=400)

    #         otp.is_used = True
    #         otp.save()

    #         refresh = RefreshToken.for_user(otp.user)

    #         return Response({
    #             "message": "OTP verificado com sucesso",
    #             "refresh": str(refresh),
    #             "access": str(refresh.access_token),
    #             "role": otp.user.role
    #         })

    #     except OTP.DoesNotExist:
    #         return Response({
    #             "error": "OTP inválido"
    #         }, status=400)
