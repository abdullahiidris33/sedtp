from django.db import models


class SupervisionReport(models.Model):
    school = models.ForeignKey('schools.School', on_delete=models.CASCADE, related_name='supervision_reports')
    sso = models.ForeignKey('accounts.User', on_delete=models.CASCADE, related_name='supervision_reports')
    visit_date = models.DateField()
    teacher_attendance_score = models.IntegerField()
    facility_score = models.IntegerField()
    comments = models.TextField()
    photo = models.ImageField(upload_to="supervision_photos/", null=True, blank=True)

    def __str__(self):
        return f"{self.school.name} - {self.visit_date}"