from rest_framework import serializers
from .models import BiometricDevice, BiometricLog


class BiometricDeviceSerializer(serializers.ModelSerializer):
    school_name = serializers.CharField(source='school.name', read_only=True)

    class Meta:
        model = BiometricDevice
        fields = "__all__"


class BiometricLogSerializer(serializers.ModelSerializer):
    teacher_username = serializers.CharField(source='teacher.username', read_only=True)
    school_name = serializers.CharField(source='school.name', read_only=True)
    device_name = serializers.CharField(source='device.device_name', read_only=True)

    class Meta:
        model = BiometricLog
        fields = "__all__"