from django.db import models


class InfrastructureReport(models.Model):
    school = models.ForeignKey('schools.School', on_delete=models.CASCADE, related_name='infrastructure_reports')
    classrooms = models.IntegerField()
    toilets = models.IntegerField()
    water_available = models.BooleanField(default=False)
    electricity_available = models.BooleanField(default=False)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.school.name} - Infrastructure Report"