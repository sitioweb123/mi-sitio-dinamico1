from django.urls import path
from .views import lista_contactos

urlpatterns = [
    path('contactos/', lista_contactos),
]