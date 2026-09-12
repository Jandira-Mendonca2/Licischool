from django.http import JsonResponse


class LicencaMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.user.is_authenticated:
            instituicao = getattr(request.user, "instituicao", None)
            if instituicao:
                try:
                    licenca = instituicao.licenca
                    if not licenca.valida:
                        return JsonResponse(
                            {"error": "Licença expirada. Contacte a administração da instituição."},
                            status=403,
                        )
                except type(instituicao).licenca.RelatedObjectDoesNotExist:
                    return JsonResponse(
                        {"error": "Instituição sem licença atribuída."},
                        status=403,
                    )

        return self.get_response(request)
