from django.db import models

class ApuroopaChitraluCategory(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class ArticleCategory(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class ApuroopaChitralu(models.Model):
    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, null = True, blank = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='apuroopa/images/', blank=True, null=True)
    description = models.TextField(blank=True)
    short_description = models.TextField(blank=True)
    description_telugu = models.TextField(blank=True)
    short_description_telugu = models.TextField(blank=True)
    link = models.URLField(blank=True)
    date = models.DateField(blank=True, null=True)
    category = models.ForeignKey(ApuroopaChitraluCategory, on_delete=models.PROTECT)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    show_highlighted = models.BooleanField(default=False)

    class Meta:
        ordering = ['title']
        verbose_name = 'Apuroopa Chitralu'
        verbose_name_plural = 'Apuroopa Chitralu'

    def __str__(self):
        return self.title


class CineKatha(models.Model):
    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, null = True, blank = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='cinekatha/images/', blank=True, null=True)
    description = models.TextField(blank=True, null = True)
    short_description = models.TextField(blank=True, null = True)
    description_telugu = models.TextField(blank=True, null = True)
    short_description_telugu = models.TextField(blank=True, null = True)
    link = models.URLField(blank=True, null = True)
    date = models.DateField(blank=True, null=True)
    event_type = models.CharField(max_length=200, blank=True, null = True)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    show_highlighted = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.title} ({self.date})"



class ArticlesOfInterest(models.Model):
    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, null = True, blank = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='articles/images/', blank=True, null=True)
    description = models.TextField(blank=True, null = True)
    short_description = models.TextField(blank=True, null = True)
    description_telugu = models.TextField(blank=True, null = True)
    short_description_telugu = models.TextField(blank=True, null = True)
    link = models.URLField(blank=True, null = True)
    date = models.DateField(blank=True, null=True)
    category = models.ForeignKey(ArticleCategory, on_delete=models.PROTECT)
    is_other_author = models.BooleanField(default=False)
    author = models.CharField(max_length = 200, null = True, blank = True)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    show_highlighted = models.BooleanField(default=False)

    def __str__(self):
        return self.title