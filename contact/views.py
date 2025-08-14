from django.http import HttpResponse, JsonResponse
from django.shortcuts import render

from .models import Contact


def get_contacts(request):
    contacts = Contact.objects.all().order_by('full_name').values()  # type: ignore
    return JsonResponse(list(contacts), safe=False)


def index(request):
    return render(request, "contact/index.html")


