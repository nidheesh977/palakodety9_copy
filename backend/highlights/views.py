from django.shortcuts import render
from rest_framework.generics import ListCreateAPIView
from .models import Carousal, PopularFilm, HighlightedArticle
from .serializers import CarousalSerializer, PopularFilmSerializer, HighlightedArticleSerializer, CineKathaSerializer
from rest_framework.views import APIView
from films.models import Film, FilmCategory
from collections import defaultdict
from rest_framework.response import Response
from articles.models import ApuroopaChitralu
from articles.models import ArticlesOfInterest, CineKatha
from rest_framework import viewsets
from datetime import date

# Create your views here.
class CarousalView(ListCreateAPIView):
    queryset = Carousal.objects.all()
    serializer_class = CarousalSerializer

class PopularFilmView(ListCreateAPIView):
    queryset = PopularFilm.objects.all()
    serializer_class = PopularFilmSerializer

class HighlightedArticleView(ListCreateAPIView):
    queryset = HighlightedArticle.objects.all()
    serializer_class = HighlightedArticleSerializer


class MegaMenuFilmView(APIView):
    def get(self, request, format=None):
        # 1. Fetch films with category data joined
        films = Film.objects.select_related('category').all().order_by('-created_at')

        grouped_movies = defaultdict(list)
        
        for film in films:
            category_key = film.category.name.lower()
            
            # Limit films per category to 3
            if len(grouped_movies[category_key]) < 3:
                film_data = {
                    "id": film.id,
                    "title": film.title,
                    "image": request.build_absolute_uri(film.image.url) if film.image else None,
                    "short": film.tags,
                    "desc": film.short_description,
                }
                grouped_movies[category_key].append(film_data)

        # 2. Extract and Sort keys, then limit to exactly 5 categories
        all_categories = sorted(list(grouped_movies.keys()))
        limited_categories = all_categories[:7]

        # 3. Reconstruct the movies dictionary to only include those 5 categories
        final_movies = {cat: grouped_movies[cat] for cat in limited_categories}

        data = {
            "movies": final_movies,
            "categories": limited_categories
        }

        return Response(data)

class ApuroopaChitraluHighlightsView(APIView):
    def get(self, request, format=None):
        # Fetch the latest 6 records
        # We use .order_by('-created_at') to get the most recent ones
        items = ApuroopaChitralu.objects.all().order_by('-created_at')[:6]
        
        data = []
        for item in items:
            data.append({
                "id": item.id,
                "image": request.build_absolute_uri(item.image.url) if item.image else None,
                "title": item.title,
                "shortDesc": item.tags,           # tags -> shortDesc
                "description": item.short_description, # short_description -> description
            })
            
        return Response(data)

class MegaMenuArticleView(APIView):
    def get(self, request, format=None):
        # 1. Fetch articles with category data joined to avoid N+1 queries
        articles = ArticlesOfInterest.objects.select_related('category').all().order_by('-created_at')

        grouped_articles = defaultdict(list)
        
        for article in articles:
            # Get the category name from the ArticleCategory model
            category_key = article.category.name.lower()
            
            # Limit: Max 3 articles per category
            if len(grouped_articles[category_key]) < 3:
                article_data = {
                    "id": article.id,
                    "title": article.title,
                    "image": request.build_absolute_uri(article.image.url) if article.image else None,
                    "short": article.tags,
                    "desc": article.short_description,
                }
                grouped_articles[category_key].append(article_data)

        # 2. Extract and Sort keys, then limit to exactly 5 categories
        all_categories = sorted(list(grouped_articles.keys()))
        limited_categories = all_categories[:7]

        # 3. Reconstruct the dictionary to only include those 5 categories
        final_articles = {cat: grouped_articles[cat] for cat in limited_categories}

        data = {
            "articles": final_articles,
            "categories": limited_categories
        }

        return Response(data)

class CineKathaView(APIView):
    def get(self, request):
        today = date.today()
        # Filter events matching today's Month and Day
        queryset = CineKatha.objects.filter(
            date__month=today.month,
            date__day=today.day
        ).order_by('-show_highlighted', '-date')[:8]
        
        serializer = CineKathaSerializer(queryset, many=True, context={'request': request})
        return Response(serializer.data)