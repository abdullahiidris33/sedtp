from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import PayrollExport
from .serializers import PayrollExportSerializer


class PayrollExportViewSet(viewsets.ModelViewSet):
    queryset = PayrollExport.objects.select_related('lga', 'generated_by').all()
    serializer_class = PayrollExportSerializer
    permission_classes = [IsAuthenticated]