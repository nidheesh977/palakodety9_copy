from rest_framework import serializers
from .models import Film, Oscar, FilmPersonality, FilmCategory


class FilmSerializer(serializers.ModelSerializer):
    class Meta:
        model = Film
        fields = '__all__'
        read_only_fields = ['id', 'created_at']
        depth = 1


class OscarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Oscar
        fields = '__all__'
        depth = 1


class FilmPersonalitySerializer(serializers.ModelSerializer):
    class Meta:
        model = FilmPersonality
        fields = '__all__'
        read_only_fields = ['id', 'created_at']

class FilmCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = FilmCategory
        fields = '__all__'