from rest_framework import serializers
from .models import PayrollExport


class PayrollExportSerializer(serializers.ModelSerializer):
    lga_name = serializers.CharField(source='lga.name', read_only=True)
    generated_by_username = serializers.CharField(source='generated_by.username', read_only=True)

    class Meta:
        model = PayrollExport
        fields = "__all__"