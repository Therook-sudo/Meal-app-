from rest_framework import serializers
from .models import Meal


class MealSerializer(serializers.ModelSerializer):
    """Serializer for the Meal model."""
    
    class Meta:
        model = Meal
        fields = ['id', 'name', 'description', 'price', 'category', 'is_available', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
