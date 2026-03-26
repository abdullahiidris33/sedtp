from django.db import models
from accounts.models import User
from schools.models import School


class AttendanceRecord(models.Model):
    STATUS_CHOICES = (
        ("Present", "Present"),
        ("Absent", "Absent"),
        ("Late", "Late"),
    )

    teacher = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="attendance_records"
    )
    school = models.ForeignKey(
        School,
        on_delete=models.CASCADE,
        related_name="attendance_records"
    )
    date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    marked_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="marked_attendance_records"
    )
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('teacher', 'date')
        ordering = ['-date', '-timestamp']

    def __str__(self):
        return f"{self.teacher.username} - {self.date} - {self.status}"


class MonthlySummary(models.Model):
    teacher = models.ForeignKey(User, on_delete=models.CASCADE, related_name='monthly_summaries')
    month = models.CharField(max_length=20)
    total_present = models.IntegerField(default=0)
    total_absent = models.IntegerField(default=0)
    total_late = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.teacher.username} - {self.month}"