from django.db import models


class State(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class LocalGovernment(models.Model):
    name = models.CharField(max_length=100)
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name='lgas')

    class Meta:
        unique_together = ('name', 'state')

    def __str__(self):
        return f"{self.name} - {self.state.name}"


class School(models.Model):
    name = models.CharField(max_length=255)
    lga = models.ForeignKey(LocalGovernment, on_delete=models.CASCADE, related_name='schools')
    address = models.TextField()
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    established_date = models.DateField(null=True, blank=True)

    class Meta:
        unique_together = ('name', 'lga')

    def __str__(self):
        return self.name