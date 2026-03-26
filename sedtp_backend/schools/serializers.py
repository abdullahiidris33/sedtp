from rest_framework import serializers
from .models import State, LocalGovernment, School


class StateSerializer(serializers.ModelSerializer):
    class Meta:
        model = State
        fields = "__all__"


class LocalGovernmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LocalGovernment
        fields = "__all__"


class SchoolSerializer(serializers.ModelSerializer):
    lga_name = serializers.CharField(source='lga.name', read_only=True)
    state_name = serializers.CharField(source='lga.state.name', read_only=True)

    class Meta:
        model = School
        fields = "__all__"