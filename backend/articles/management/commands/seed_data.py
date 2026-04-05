from django.core.management.base import BaseCommand
from articles.models import ApuroopaChitraluCategory, ArticleCategory, ApuroopaChitralu, CineKatha, Article
from films.models import FilmCategory, Film, Oscar, FilmPersonality
from highlights.models import Carousal, PopularFilm, HighlightedArticle
from django.utils.text import slugify
from datetime import date
import random

class Command(BaseCommand):
    help = 'Seeds dummy data for Articles and Films models'

    def handle(self, *args, **options):
        self.stdout.write("Seeding data...")

        # 1. Categories
        categories_data = {
            ApuroopaChitraluCategory: [],
            ArticleCategory: [],
            FilmCategory: []
        }

        for model in categories_data:
            model_name = model.__name__
            for i in range(1, 6):
                name = f"{model_name} {i}"
                cat, created = model.objects.get_or_create(name=name)
                categories_data[model].append(cat)
                if created:
                    self.stdout.write(f"Created category: {name}")

        # 2. Items per category (10 per category)
        # ApuroopaChitralu
        for cat in categories_data[ApuroopaChitraluCategory]:
            for i in range(1, 11):
                title = f"Apuroopa Chitralu {cat.name} Title {i}"
                slug = slugify(title)
                ApuroopaChitralu.objects.update_or_create(
                    title=title,
                    defaults={
                        'title_telugu': f"అపురూప చిత్రాలు {cat.name} {i}",
                        'tags': 'film, classic',
                        'image': 'placeholder.png',
                        'description': f"Description for Apuroopa Chitralu {i} in {cat.name}",
                        'short_description': f"Short desc for {i}",
                        'description_telugu': f"తెలుగు వివరణ {i}",
                        'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                        'link': 'https://example.com',
                        'date': date.today(),
                        'category': cat,
                        'slug': slug,
                        'show_highlighted': random.choice([True, False])
                    }
                )

        # Article
        for cat in categories_data[ArticleCategory]:
            for i in range(1, 11):
                title = f"Article {cat.name} Title {i}"
                slug = slugify(title)
                Article.objects.update_or_create(
                    title=title,
                    defaults={
                        'title_telugu': f"వ్యాసం {cat.name} {i}",
                        'tags': 'article, info',
                        'image': 'placeholder.png',
                        'description': f"Description for Article {i} in {cat.name}",
                        'short_description': f"Short desc for {i}",
                        'description_telugu': f"తెలుగు వివరణ {i}",
                        'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                        'link': 'https://example.com',
                        'date': date.today(),
                        'category': cat,
                        'slug': slug,
                        'is_other_author': False,
                        'author': 'Admin',
                        'show_highlighted': random.choice([True, False])
                    }
                )

        # Film
        for cat in categories_data[FilmCategory]:
            for i in range(1, 11):
                title = f"Film {cat.name} Title {i}"
                slug = slugify(title)
                Film.objects.update_or_create(
                    title=title,
                    defaults={
                        'title_telugu': f"సినిమా {cat.name} {i}",
                        'tags': 'film, movie',
                        'image': 'placeholder.png',
                        'description': f"Description for Film {i} in {cat.name}",
                        'description_telugu': f"తెలుగు వివరణ {i}",
                        'short_description': f"Short desc for {i}",
                        'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                        'link': 'https://example.com',
                        'date': date.today(),
                        'category': cat,
                        'country': 'India',
                        'language': 'Telugu',
                        'slug': slug,
                        'show_highlighted': random.choice([True, False])
                    }
                )

        # Oscar
        for cat in categories_data[FilmCategory]:
            for i in range(1, 11):
                title = f"Oscar Film {cat.name} Title {i}"
                slug = slugify(title)
                Oscar.objects.update_or_create(
                    title=title,
                    defaults={
                        'title_telugu': f"ఆస్కార్ సినిమా {cat.name} {i}",
                        'tags': 'oscar, award',
                        'image': 'placeholder.png',
                        'description': f"Description for Oscar Film {i} in {cat.name}",
                        'short_description': f"Short desc for {i}",
                        'description_telugu': f"తెలుగు వివరణ {i}",
                        'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                        'link': 'https://example.com',
                        'date': date.today(),
                        'category': cat,
                        'slug': slug,
                        'show_highlighted': random.choice([True, False])
                    }
                )

        # CineKatha (doesn't have category)
        for i in range(1, 21):
            title = f"Cine Katha Title {i}"
            slug = slugify(title)
            CineKatha.objects.update_or_create(
                title=title,
                defaults={
                    'title_telugu': f"సినీ కథ {i}",
                    'tags': 'story, cine',
                    'image': 'placeholder.png',
                    'description': f"Description for Cine Katha {i}",
                    'short_description': f"Short desc for {i}",
                    'description_telugu': f"తెలుగు వివరణ {i}",
                    'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                    'link': 'https://example.com',
                    'date': date.today(),
                    'event_type': 'Event',
                    'slug': slug,
                    'show_highlighted': random.choice([True, False])
                }
            )

        # FilmPersonality (doesn't have category)
        for i in range(1, 21):
            personality_name = f"Personality Name {i}"
            title = f"Title for {personality_name}"
            slug = slugify(title)
            FilmPersonality.objects.update_or_create(
                personality_name=personality_name,
                defaults={
                    'title': title,
                    'title_telugu': f"పేరు {i}",
                    'tags': 'personality, star',
                    'image': 'placeholder.png',
                    'description': f"Description for Personality {i}",
                    'short_description': f"Short desc for {i}",
                    'description_telugu': f"తెలుగు వివరణ {i}",
                    'short_description_telugu': f"తెలుగు చిన్న వివరణ {i}",
                    'link': 'https://example.com',
                    'date': date.today(),
                    'slug': slug
                }
            )

        # 3. Highlights (5 items each)
        self.stdout.write("Seeding highlights...")
        
        # Carousal (ApuroopaChitralu)
        carousal_items = ApuroopaChitralu.objects.all().order_by('?')[:5]
        for item in carousal_items:
            Carousal.objects.get_or_create(card=item)
            
        # PopularFilm (Film)
        popular_films = Film.objects.all().order_by('?')[:5]
        for item in popular_films:
            PopularFilm.objects.get_or_create(card=item)
            
        # HighlightedArticle (Article)
        highlighted_articles = Article.objects.all().order_by('?')[:5]
        for item in highlighted_articles:
            HighlightedArticle.objects.get_or_create(card=item)

        self.stdout.write(self.style.SUCCESS("Successfully seeded dummy data!"))
