# from rest_framework import viewsets
# from rest_framework.permissions import IsAuthenticated
# from .models import TeacherProfile
# from .serializers import TeacherProfileSerializer


# class TeacherProfileViewSet(viewsets.ModelViewSet):
#     queryset = TeacherProfile.objects.select_related('user').all()
#     serializer_class = TeacherProfileSerializer
#     permission_classes = [IsAuthenticated]
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import TeacherProfile
from .serializers import TeacherProfileSerializer


class TeacherProfileViewSet(viewsets.ModelViewSet):
    serializer_class = TeacherProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return TeacherProfile.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return TeacherProfile.objects.select_related("user").all()

        if role_name in ["secretary", "sso"] and user.lga:
            return TeacherProfile.objects.select_related("user").filter(user__lga=user.lga)

        if role_name == "principal" and user.school:
            return TeacherProfile.objects.select_related("user").filter(user__school=user.school)

        if role_name == "teacher":
            return TeacherProfile.objects.select_related("user").filter(user=user)

        return TeacherProfile.objects.none()