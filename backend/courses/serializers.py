from rest_framework import serializers
from .models import Course

class CourseSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source = 'slug', read_only = True)

    class Meta:
        model = Course
        fields = (
            "id", "title", "description", "category", "difficulty",
            "price", "icon", "keywords", "objectives", "lessons",
        )
