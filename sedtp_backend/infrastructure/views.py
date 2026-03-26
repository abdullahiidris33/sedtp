from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import InfrastructureReport
from .serializers import InfrastructureReportSerializer


class InfrastructureReportViewSet(viewsets.ModelViewSet):
    serializer_class = InfrastructureReportSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return InfrastructureReport.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return InfrastructureReport.objects.select_related("school").all()

        if role_name in ["secretary", "sso"] and user.lga:
            return InfrastructureReport.objects.select_related("school").filter(school__lga=user.lga)

        if role_name in ["principal", "teacher"] and user.school:
            return InfrastructureReport.objects.select_related("school").filter(school=user.school)

        return InfrastructureReport.objects.none()