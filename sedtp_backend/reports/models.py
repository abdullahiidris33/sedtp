from django.db import models


class GeneratedReport(models.Model):
    REPORT_TYPES = (
        ('attendance', 'Attendance'),
        ('supervision', 'Supervision'),
        ('infrastructure', 'Infrastructure'),
        ('payroll', 'Payroll'),
    )

    report_type = models.CharField(max_length=50, choices=REPORT_TYPES)
    generated_by = models.ForeignKey('accounts.User', on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    file = models.FileField(upload_to='generated_reports/', null=True, blank=True)

    def __str__(self):
        return f"{self.report_type} - {self.created_at.date()}"