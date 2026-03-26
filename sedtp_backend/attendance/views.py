# from rest_framework import viewsets
# from rest_framework.permissions import IsAuthenticated
# from .models import AttendanceRecord
# from .serializers import AttendanceRecordSerializer


# class AttendanceRecordViewSet(viewsets.ModelViewSet):
#     serializer_class = AttendanceRecordSerializer
#     permission_classes = [IsAuthenticated]

#     def get_queryset(self):
#         user = self.request.user

#         if not user.is_authenticated or not user.role:
#             return AttendanceRecord.objects.none()

#         role_name = user.role.name.lower()

#         if role_name in ["governor", "chairman"]:
#             return AttendanceRecord.objects.select_related("teacher", "school", "marked_by").all()

#         if role_name in ["secretary", "sso"]:
#             if user.lga:
#                 return AttendanceRecord.objects.select_related("teacher", "school", "marked_by").filter(
#                     school__lga=user.lga
#                 )
#             return AttendanceRecord.objects.none()

#         if role_name == "principal":
#             if user.school:
#                 return AttendanceRecord.objects.select_related("teacher", "school", "marked_by").filter(
#                     school=user.school
#                 )
#             return AttendanceRecord.objects.none()

#         if role_name == "teacher":
#             return AttendanceRecord.objects.select_related("teacher", "school", "marked_by").filter(
#                 teacher=user
#             )

#         return AttendanceRecord.objects.none()

#     def perform_create(self, serializer):
#         serializer.save(marked_by=self.request.user)
from django.db.models import Count
from django.db.models.functions import TruncDate
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import AttendanceRecord
from .serializers import AttendanceRecordSerializer


class AttendanceRecordViewSet(viewsets.ModelViewSet):
    serializer_class = AttendanceRecordSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if not user.is_authenticated or not user.role:
            return AttendanceRecord.objects.none()

        role_name = user.role.name.lower()

        if role_name in ["governor", "chairman"]:
            return AttendanceRecord.objects.select_related(
                "teacher", "school", "marked_by"
            ).all()

        if role_name in ["secretary", "sso"]:
            if user.lga:
                return AttendanceRecord.objects.select_related(
                    "teacher", "school", "marked_by"
                ).filter(school__lga=user.lga)
            return AttendanceRecord.objects.none()

        if role_name == "principal":
            if user.school:
                return AttendanceRecord.objects.select_related(
                    "teacher", "school", "marked_by"
                ).filter(school=user.school)
            return AttendanceRecord.objects.none()

        if role_name == "teacher":
            return AttendanceRecord.objects.select_related(
                "teacher", "school", "marked_by"
            ).filter(teacher=user)

        return AttendanceRecord.objects.none()

    def perform_create(self, serializer):
        serializer.save(marked_by=self.request.user)


class AttendanceTrendView(APIView):
    permission_classes = [IsAuthenticated]

    def get_filtered_queryset(self, user):
        if not user.is_authenticated or not user.role:
            return AttendanceRecord.objects.none()

        role_name = user.role.name.lower()

        qs = AttendanceRecord.objects.all()

        if role_name in ["governor", "chairman"]:
            return qs

        if role_name in ["secretary", "sso"]:
            if user.lga:
                return qs.filter(school__lga=user.lga)
            return AttendanceRecord.objects.none()

        if role_name == "principal":
            if user.school:
                return qs.filter(school=user.school)
            return AttendanceRecord.objects.none()

        if role_name == "teacher":
            return qs.filter(teacher=user)

        return AttendanceRecord.objects.none()

    def get(self, request, *args, **kwargs):
        queryset = self.get_filtered_queryset(request.user)

        trend = (
            queryset
            .annotate(day=TruncDate("date"))
            .values("day")
            .annotate(count=Count("id"))
            .order_by("day")
        )

        data = [
            {
                "date": item["day"].strftime("%Y-%m-%d") if item["day"] else "",
                "count": item["count"],
            }
            for item in trend
        ]

        return Response(data)
    