from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.core.management.base import BaseCommand
from django.conf import settings
from django.utils import timezone

from accounts.models import Licenca

User = get_user_model()


class Command(BaseCommand):
    help = "Verifica licenças a expirar/expiradas e envia lembretes aos admins"

    def add_arguments(self, parser):
        parser.add_argument(
            "--dias",
            type=int,
            default=30,
            help="Dias antes do vencimento para enviar lembrete (padrão: 30)",
        )

    def handle(self, *args, **options):
        dias_alerta = options["dias"]
        agora = timezone.now()
        limite = agora + timedelta(days=dias_alerta)

        licencas = Licenca.objects.select_related("instituicao").filter(
            ativa=True,
        )

        enviados = 0

        for licenca in licencas:
            admins = User.objects.filter(
                instituicao=licenca.instituicao,
                role="admin",
                is_deleted=False,
            )

            if not admins.exists():
                continue

            if not licenca.valida:
                assunto = f"Licença Expirada - {licenca.instituicao.nome}"
                mensagem = (
                    f"A licença da instituição {licenca.instituicao.nome} "
                    f"(plano {licenca.plano}) expirou em "
                    f"{licenca.data_fim.strftime('%d/%m/%Y %H:%M')}.\n\n"
                    f"Renove a licença para restabelecer o acesso."
                )
                for admin in admins:
                    send_mail(
                        assunto,
                        mensagem,
                        settings.DEFAULT_FROM_EMAIL,
                        [admin.email],
                        fail_silently=True,
                    )
                    print(
                        f"[LEMBRETE] Licença EXPIRADA: {licenca.instituicao.nome} "
                        f"→ email enviado para {admin.email}"
                    )
                    enviados += 1

            elif licenca.data_fim <= limite:
                dias_restantes = (licenca.data_fim - agora).days
                assunto = f"Licença a Expirar - {licenca.instituicao.nome}"
                mensagem = (
                    f"A licença da instituição {licenca.instituicao.nome} "
                    f"(plano {licenca.plano}) expira em "
                    f"{licenca.data_fim.strftime('%d/%m/%Y %H:%M')} "
                    f"(dentro de {dias_restantes} dias).\n\n"
                    f"Renove a licença para evitar interrupção do serviço."
                )
                for admin in admins:
                    send_mail(
                        assunto,
                        mensagem,
                        settings.DEFAULT_FROM_EMAIL,
                        [admin.email],
                        fail_silently=True,
                    )
                    print(
                        f"[LEMBRETE] Licença a expirar em {dias_restantes}d: "
                        f"{licenca.instituicao.nome} → email enviado para {admin.email}"
                    )
                    enviados += 1

        self.stdout.write(
            self.style.SUCCESS(f"{enviados} lembretes enviados.")
        )
