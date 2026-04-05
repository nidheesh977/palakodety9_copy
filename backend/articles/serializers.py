from rest_framework import serializers
from .models import ApuroopaChitralu, CineKatha, ArticlesOfInterest, ArticleCategory, ApuroopaChitraluCategory


class ApuroopaChitraluSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApuroopaChitralu
        fields = '__all__'
        depth=1

class ApuroopaChitraluCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ApuroopaChitraluCategory
        fields = '__all__'


class CineKathaSerializer(serializers.ModelSerializer):
    class Meta:
        model = CineKatha
        fields = '__all__'



class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArticlesOfInterest
        fields = '__all__'
        depth = 1

class ArticleCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ArticleCategory
        fields = '__all__'