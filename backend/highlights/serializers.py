from rest_framework import serializers
from .models import Carousal, PopularFilm, HighlightedArticle
from articles.models import ArticlesOfInterest, CineKatha

class CarousalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Carousal
        fields = "__all__"
        depth = 2

class PopularFilmSerializer(serializers.ModelSerializer):
    class Meta:
        model = PopularFilm
        fields = "__all__"
        depth = 2

class HighlightedArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = HighlightedArticle
        fields = "__all__"  
        depth = 2

class CineKathaSerializer(serializers.ModelSerializer):
    # If you want to format the date specifically for the frontend
    year = serializers.SerializerMethodField()

    class Meta:
        model = CineKatha
        fields = [
            'id', 'title', 'title_telugu', 'image', 
            'short_description', 'short_description_telugu', 
            'link', 'date', 'event_type', 'slug', 'year'
        ]

    def get_year(self, obj):
        return obj.date.year if obj.date else None