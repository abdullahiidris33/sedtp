from django.db import models
from accounts.models import User


class TeacherProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    employment_date = models.DateField()
    staff_id = models.CharField(max_length=50, unique=True)
    grade_level = models.CharField(max_length=20)
    status = models.CharField(max_length=20, default="Active")

    def __str__(self):
        return f"{self.user.username} - {self.staff_id}"