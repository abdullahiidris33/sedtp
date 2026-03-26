from django.contrib import admin
from .models import BiometricDevice,BiometricLog

# Register your models here.
admin.site.register(BiometricDevice)
admin.site.register(BiometricLog)
