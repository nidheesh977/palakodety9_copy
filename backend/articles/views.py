from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
)
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import ApuroopaChitralu, CineKatha, ArticlesOfInterest, ArticleCategory, ApuroopaChitraluCategory
from .serializers import ApuroopaChitraluSerializer, CineKathaSerializer, ArticleSerializer, ArticleCategorySerializer, ApuroopaChitraluCategorySerializer
from datetime import date

class ApuroopaListCreateAPIView(ListCreateAPIView):
    serializer_class = ApuroopaChitraluSerializer
    queryset = ApuroopaChitralu.objects.all()

class ApuroopaCategoryListCreateAPIView(ListCreateAPIView):
    serializer_class = ApuroopaChitraluCategorySerializer
    queryset = ApuroopaChitraluCategory.objects.all()


class ApuroopaRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = ApuroopaChitralu.objects.all()
    serializer_class = ApuroopaChitraluSerializer

class CineKathaListCreateAPIView(ListCreateAPIView):
    serializer_class = CineKathaSerializer

    def get_queryset(self):
        today = date.today()
        
        # 1. -show_highlighted: Puts 'True' (1) before 'False' (0)
        # 2. -date: Puts the most recent years first within those groups
        return CineKatha.objects.filter(
            date__month=today.month,
            date__day=today.day
        ).order_by('-show_highlighted', '-date')

class CineKathaRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = CineKatha.objects.all()
    serializer_class = CineKathaSerializer



class ArticleListCreateAPIView(ListCreateAPIView):
    serializer_class = ArticleSerializer
    queryset = ArticlesOfInterest.objects.all()

class ArticleCategoryListCreateAPIView(ListCreateAPIView):
    serializer_class = ArticleCategorySerializer
    queryset = ArticleCategory.objects.all()


class ArticleRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = ArticlesOfInterest.objects.all()
    serializer_class = ArticleSerializer

