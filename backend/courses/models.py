from django.db import models

class Course(models.Model):
    slug = models.SlugField(max_length=100, unique=True)
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=100)
    difficulty = models.CharField(max_length=20)
    price = models.PositiveIntegerField()
    icon = models.CharField(max_length=100, blank=True)
    keywords = models.JSONField(default=list, blank=True)
    objectives = models.JSONField(default=list, blank=True)
    lessons = models.JSONField(default=list)

    def __str__(self):
        return self.title