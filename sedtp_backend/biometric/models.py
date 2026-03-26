from django.db import models


class BiometricDevice(models.Model):
    school = models.ForeignKey('schools.School', on_delete=models.CASCADE, related_name='biometric_devices')
    device_name = models.CharField(max_length=100)
    serial_number = models.CharField(max_length=100, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.device_name} - {self.school.name}"


class BiometricLog(models.Model):
    teacher = models.ForeignKey('accounts.User', on_delete=models.CASCADE, related_name='biometric_logs')
    school = models.ForeignKey('schools.School', on_delete=models.CASCADE, related_name='biometric_logs')
    device = models.ForeignKey(BiometricDevice, on_delete=models.SET_NULL, null=True, blank=True)
    scan_time = models.DateTimeField()
    status = models.CharField(max_length=20, default='Present')

    def __str__(self):
        return f"{self.teacher.username} - {self.scan_time}"