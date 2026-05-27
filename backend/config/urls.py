from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

def inicio(request):
    return HttpResponse("Servidor Django funcionando correctamente")

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('contactos_app.urls')),
    path('', inicio),
]