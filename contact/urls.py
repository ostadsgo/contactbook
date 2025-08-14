from django.urls import path

from . import views

urlpatterns = [
    path("get_contacts/", views.get_contacts, name="all_contacts"),
    path("", views.index, name="home"),
]
