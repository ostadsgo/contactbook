from django.contrib import admin

from .models import Contact, Fax, Fax1, Group


# TODO: Make inhenced Admin site


admin.site.register(Contact)
admin.site.register(Fax)
admin.site.register(Fax1)
admin.site.register(Group)
