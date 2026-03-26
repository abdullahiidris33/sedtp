from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import State, LocalGovernment, School
from .serializers import StateSerializer, LocalGovernmentSerializer, SchoolSerializer


class StateViewSet(viewsets.ModelViewSet):
    queryset = State.objects.all()
    serializer_class = StateSerializer
    permission_classes = [IsAuthenticated]


class LocalGovernmentViewSet(viewsets.ModelViewSet):
    serializer_class = LocalGovernmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return LocalGovernment.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return LocalGovernment.objects.select_related("state").all()

        if role_name in ["secretary", "sso"] and user.lga:
            return LocalGovernment.objects.select_related("state").filter(id=user.lga.id)

        if role_name in ["principal", "teacher"] and user.school:
            return LocalGovernment.objects.select_related("state").filter(id=user.school.lga.id)

        return LocalGovernment.objects.none()


class SchoolViewSet(viewsets.ModelViewSet):
    serializer_class = SchoolSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return School.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return School.objects.select_related("lga", "lga__state").all()

        if role_name in ["secretary", "sso"] and user.lga:
            return School.objects.select_related("lga", "lga__state").filter(lga=user.lga)

        if role_name in ["principal", "teacher"] and user.school:
            return School.objects.select_related("lga", "lga__state").filter(id=user.school.id)

        return School.objects.none()