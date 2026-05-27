from django.http import JsonResponse
from .models import Contacto

def lista_contactos(request):
    contactos = list(Contacto.objects.values())
    return JsonResponse(contactos, safe=False)