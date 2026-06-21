from django.utils import timezone
from rest_framework import filters, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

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
from .serializers import (
    CompetitionSerializer,
    ExplicacaoSerializer,
    InqueritoSerializer,
    LostFoundItemSerializer,
    MonografiaSerializer,
    ProductSerializer,
    ResumoSerializer,
    TutoriaItemSerializer,
    TutorSerializer,
    WinnerSerializer,
)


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


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("-created_at")
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "subtitle", "author"]


class TutoriaItemViewSet(viewsets.ModelViewSet):
    queryset = TutoriaItem.objects.all().order_by("-created_at")
    serializer_class = TutoriaItemSerializer
    permission_classes = [AllowAny]


class InqueritoViewSet(SoftDeleteModelViewSet):
    queryset = Inquerito.objects.all().order_by("-created_at")
    serializer_class = InqueritoSerializer
    permission_classes = [AllowAny]

    @action(detail=True, methods=["post"])
    def vote(self, request, pk=None):
        inquerito = self.get_object()
        option = request.data.get("option")
        if option == "option1":
            inquerito.votes1 += 1
        elif option == "option2":
            inquerito.votes2 += 1
        elif option == "option3":
            inquerito.votes3 += 1
        elif option == "option4":
            inquerito.votes4 += 1
        else:
            return Response({"error": "Opção inválida"}, status=400)
        inquerito.save()
        return Response(InqueritoSerializer(inquerito).data)


class CompetitionViewSet(SoftDeleteModelViewSet):
    queryset = Competition.objects.all().order_by("-created_at")
    serializer_class = CompetitionSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "tema", "curso"]


class WinnerViewSet(viewsets.ModelViewSet):
    queryset = Winner.objects.all().order_by("-created_at")
    serializer_class = WinnerSerializer
    permission_classes = [AllowAny]


class ExplicacaoViewSet(viewsets.ModelViewSet):
    queryset = Explicacao.objects.all().order_by("-created_at")
    serializer_class = ExplicacaoSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["disciplina", "explicador", "nivel"]


class ResumoViewSet(viewsets.ModelViewSet):
    queryset = Resumo.objects.all().order_by("-created_at")
    serializer_class = ResumoSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["titulo", "disciplina", "autor"]


class LostFoundItemViewSet(SoftDeleteModelViewSet):
    queryset = LostFoundItem.objects.all().order_by("-created_at")
    serializer_class = LostFoundItemSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["titulo", "local", "descricao"]


class MonografiaViewSet(SoftDeleteModelViewSet):
    queryset = Monografia.objects.all().order_by("-created_at")
    serializer_class = MonografiaSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["titulo", "autor", "area"]


class TutorViewSet(viewsets.ModelViewSet):
    queryset = Tutor.objects.all().order_by("-created_at")
    serializer_class = TutorSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["nome", "area"]
