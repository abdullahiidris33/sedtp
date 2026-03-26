from django.contrib import admin
from .models import LocalGovernment,School,State

# Register your models here.
admin.site.register(LocalGovernment)
admin.site.register(School)
admin.site.register(State)