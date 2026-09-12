from accounts import views as UserViews
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    CompetitionViewSet,
    InqueritoViewSet,
    LostFoundItemViewSet,
    MonografiaViewSet,
    ProductViewSet,
    ResumoViewSet,
    TutoriaItemViewSet,
    TutorViewSet,
    WinnerViewSet,
)

router = DefaultRouter()

router.register("products", ProductViewSet)
router.register("tutoria", TutoriaItemViewSet)
router.register("inqueritos", InqueritoViewSet)
router.register("competicoes", CompetitionViewSet)
router.register("vencedores", WinnerViewSet)
router.register("resumos", ResumoViewSet)
router.register("lostfound", LostFoundItemViewSet)
router.register("monografias", MonografiaViewSet)
router.register("tutores", TutorViewSet)


router.register(r"schools", UserViews.SchoolViewSet)
 
router.register(r"instituicoes", UserViews.InstituicaoViewSet)

router.register(r"licencas", UserViews.LicencaViewSet)

router.register(r"categorias", UserViews.CategoriaViewSet)

router.register(r"localizacoes", UserViews.LocalizacaoViewSet)

router.register(r"explicacoes", UserViews.ExplicacaoViewSet)

router.register(r"vendas", UserViews.VendaViewSet)

router.register(r"alugueis", UserViews.AluguelViewSet)


urlpatterns = [
    path("register/", UserViews.RegisterView.as_view()),
    path("login/", UserViews.LoginView.as_view()),
    path("verify-otp/", UserViews.VerifyOTPView.as_view()),
    path("", include(router.urls)),
    path("dashboard/stats/", UserViews.DashboardStatsView.as_view()),
    path("publications/", UserViews.PublicationListCreateView.as_view()),
    path(
        "publications/<str:tipo>/<int:pk>/",
        UserViews.PublicationDetailUpdateView.as_view(),
    ),
    path(
        "publications/<str:tipo>/<int:pk>/restore/",
        UserViews.PublicationRestoreAPIView.as_view(),
    ),
    path("students/", UserViews.StudentListView.as_view()),
    path("teachers/", UserViews.TeacherListView.as_view()),
    path("admins/", UserViews.AdminListView.as_view()),
    path("activities/", UserViews.ActivityListView.as_view()),
    path("users/delete/<int:pk>/", UserViews.DeleteUserView.as_view()),
    path("users/restore/<int:pk>/", UserViews.UserRestoreAPIView.as_view()),
    path("users/deleted/", UserViews.DeletedUserListAPIView.as_view()),
    path("users/<int:pk>/", UserViews.UserDetailUpdateAPIView.as_view()),
    path("users/", UserViews.UserListAPIView.as_view()),
    path("dashboard/users/", UserViews.DashboardUsersView.as_view()),
    path("dashboard/charts/", UserViews.DashboardChartsView.as_view()),
    path("tutor/perfil/", UserViews.TutorProfileView.as_view()),
]
