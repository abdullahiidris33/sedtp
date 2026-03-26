from django.contrib import admin
from .models import Role,User
from django.contrib.auth.admin import UserAdmin

# Register your models here.
@admin.register(Role)
class RoleAdmin(admin.ModelAdmin):
    list_display = ["id", "name"]

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    model = User
    list_display = [
        "id",
        "username",
        "email",
        "first_name",
        "last_name",
        "role",
        "lga",
        "school",
        "is_staff",
        "is_active"
    ]

    fieldsets = UserAdmin.fieldsets + (
        ("extra info", {"fields":("role", "lga", "school","phone")}),
    )
