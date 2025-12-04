from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class Tasks(models.Model):
    id = models.IntegerField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="tasks")
    checked = models.BooleanField(default=False)
    item = models.CharField(max_length=200)

    def __str__(self):
        return self.item

