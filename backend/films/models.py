from django.db import models

class FilmCategory(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Film(models.Model):

    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, blank=True, null = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='films/images/', blank=True, null=True)
    description = models.TextField(blank=True, null = True)
    description_telugu = models.TextField(blank=True, null = True)
    short_description = models.TextField(blank=True, null = True)
    short_description_telugu = models.TextField(blank=True, null = True)
    link = models.URLField(blank=True, null = True)
    date = models.DateField(blank=True, null=True)
    category = models.ForeignKey(FilmCategory, on_delete=models.PROTECT)
    country = models.CharField(max_length=100, blank=True, null = True)
    language = models.CharField(max_length=100, blank=True, null = True)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    show_highlighted = models.BooleanField(default=False)
    is_other_author = models.BooleanField(default = False)
    author = models.CharField(max_length = 200, null = True, blank = True)

    def __str__(self):
        return f"{self.title}"

class Oscar(models.Model):
    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, blank=True, null = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='oscars/images/', blank=True, null=True)
    description = models.TextField(blank=True, null = True)
    short_description = models.TextField(blank=True, null = True)
    description_telugu = models.TextField(blank=True, null = True)
    short_description_telugu = models.TextField(blank=True, null = True)
    link = models.URLField(blank=True, null = True)
    date = models.DateField(blank=True, null=True)
    category = models.ForeignKey(FilmCategory, on_delete=models.PROTECT)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    show_highlighted = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.title}"


class FilmPersonality(models.Model):
    title = models.CharField(max_length=500, unique = True)
    title_telugu = models.CharField(max_length=500, blank=True, null = True)
    tags = models.CharField(max_length=500, blank=True, null = True)
    image = models.ImageField(upload_to='personalities/images/', blank=True, null=True)
    description = models.TextField(blank=True, null = True)
    short_description = models.TextField(blank=True, null = True)
    description_telugu = models.TextField(blank=True, null = True)
    short_description_telugu = models.TextField(blank=True, null = True)
    link = models.URLField(blank=True, null = True)
    date = models.DateField(blank=True, null=True)
    personality_name = models.CharField(max_length=300)
    slug = models.SlugField(max_length=500, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['personality_name']
        verbose_name_plural = 'Film Personalities'

    def __str__(self):
        return self.personality_name