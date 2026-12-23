# from django.shortcuts import render
# Create your views here.
from rest_framework.generics import ListAPIView
from rest_framework.permissions import AllowAny

from .models import Course
from .serializers import CourseSerializer

class CourseList(ListAPIView):
    queryset = Course.objects.order_by('pk')
    serializer_class = CourseSerializer
    permission_class = [AllowAny]
    pagination_class = None
