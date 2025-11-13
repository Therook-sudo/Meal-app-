from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Meal
from .serializers import MealSerializer


class MealViewSet(viewsets.ModelViewSet):
    """
    ViewSet for viewing and editing Meal instances.
    
    Provides CRUD operations:
    - list: GET /api/meals/
    - create: POST /api/meals/
    - retrieve: GET /api/meals/{id}/
    - update: PUT /api/meals/{id}/
    - partial_update: PATCH /api/meals/{id}/
    - destroy: DELETE /api/meals/{id}/
    """
    queryset = Meal.objects.all()
    serializer_class = MealSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'description', 'category']
    ordering_fields = ['name', 'price', 'created_at']
