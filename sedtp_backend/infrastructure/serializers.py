from rest_framework import serializers
from .models import InfrastructureReport


class InfrastructureReportSerializer(serializers.ModelSerializer):
    school_name = serializers.CharField(source='school.name', read_only=True)

    class Meta:
        model = InfrastructureReport
        fields = "__all__"