from django.db import models


class PayrollExport(models.Model):
    lga = models.ForeignKey('schools.LocalGovernment', on_delete=models.CASCADE, related_name='payroll_exports')
    month = models.DateField()
    generated_by = models.ForeignKey('accounts.User', on_delete=models.SET_NULL, null=True, blank=True)
    approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.lga.name} - {self.month}"