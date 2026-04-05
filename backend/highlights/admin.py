from django.contrib import admin
from .models import Carousal, PopularFilm, HighlightedArticle

# Register your models here.
admin.site.register(Carousal)
admin.site.register(PopularFilm)
admin.site.register(HighlightedArticle)