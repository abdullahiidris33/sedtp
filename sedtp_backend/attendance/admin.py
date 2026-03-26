from django.contrib import admin
from .models import AttendanceRecord,MonthlySummary

# Register your models here.
admin.site.register(AttendanceRecord)
admin.site.register(MonthlySummary)

