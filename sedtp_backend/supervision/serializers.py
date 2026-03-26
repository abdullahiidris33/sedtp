from rest_framework import serializers
from .models import SupervisionReport


class SupervisionReportSerializer(serializers.ModelSerializer):
    school_name = serializers.CharField(source='school.name', read_only=True)
    sso_username = serializers.CharField(source='sso.username', read_only=True)

    class Meta:
        model = SupervisionReport
        fields = "__all__"