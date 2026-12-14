from django.urls import path
from .views import ProductoAPIView

urlpatterns = [
    path('productos/', ProductoAPIView.as_view(), name='lista_productos'),
]
