from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import GeneratedReport
from .serializers import GeneratedReportSerializer


class GeneratedReportViewSet(viewsets.ModelViewSet):
    queryset = GeneratedReport.objects.select_related('generated_by').all()
    serializer_class = GeneratedReportSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(generated_by=self.request.user)