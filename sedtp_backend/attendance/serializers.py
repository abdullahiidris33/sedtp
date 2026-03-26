from rest_framework import serializers
from .models import AttendanceRecord, MonthlySummary


class AttendanceRecordSerializer(serializers.ModelSerializer):
    teacher_username = serializers.CharField(source='teacher.username', read_only=True)
    school_name = serializers.CharField(source='school.name', read_only=True)
    marked_by_username = serializers.CharField(source='marked_by.username', read_only=True)

    class Meta:
        model = AttendanceRecord
        fields = "__all__"


class MonthlySummarySerializer(serializers.ModelSerializer):
    teacher_username = serializers.CharField(source='teacher.username', read_only=True)

    class Meta:
        model = MonthlySummary
        fields = "__all__"