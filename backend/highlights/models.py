from django.db import models
from articles.models import ApuroopaChitralu, ArticlesOfInterest
from films.models import Film

class Carousal(models.Model):
    card = models.ForeignKey(ApuroopaChitralu, on_delete = models.PROTECT)

    def __str__(self):
        return self.card.title
    
    

class PopularFilm(models.Model):
    card = models.ForeignKey(Film, on_delete = models.PROTECT)

    def __str__(self):
        return self.card.title

class HighlightedArticle(models.Model):
    card = models.ForeignKey(ArticlesOfInterest, on_delete = models.PROTECT)

    def __str__(self):
        return self.card.title
    
