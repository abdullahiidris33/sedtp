from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import BiometricDevice, BiometricLog
from .serializers import BiometricDeviceSerializer, BiometricLogSerializer


class BiometricDeviceViewSet(viewsets.ModelViewSet):
    queryset = BiometricDevice.objects.select_related('school').all()
    serializer_class = BiometricDeviceSerializer
    permission_classes = [IsAuthenticated]


class BiometricLogViewSet(viewsets.ModelViewSet):
    queryset = BiometricLog.objects.select_related('teacher', 'school', 'device').all()
    serializer_class = BiometricLogSerializer
    permission_classes = [IsAuthenticated]