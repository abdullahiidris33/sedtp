from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import SupervisionReport
from .serializers import SupervisionReportSerializer


class SupervisionReportViewSet(viewsets.ModelViewSet):
    serializer_class = SupervisionReportSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return SupervisionReport.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return SupervisionReport.objects.select_related("school", "sso").all()

        if role_name in ["secretary", "sso"] and user.lga:
            return SupervisionReport.objects.select_related("school", "sso").filter(school__lga=user.lga)

        if role_name == "principal" and user.school:
            return SupervisionReport.objects.select_related("school", "sso").filter(school=user.school)

        return SupervisionReport.objects.none()

    def perform_create(self, serializer):
        serializer.save(sso=self.request.user)