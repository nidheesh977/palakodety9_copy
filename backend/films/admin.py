from django.contrib import admin
from .models import Film, Oscar, FilmPersonality, FilmCategory

@admin.register(Film)
class FilmAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'show_highlighted', 'created_at')
    list_filter = ('category', 'show_highlighted', 'date')
    search_fields = ('title', 'title_telugu', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'

@admin.register(Oscar)
class OscarAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'show_highlighted', 'created_at')
    list_filter = ('show_highlighted', 'date')
    search_fields = ('title', 'category', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'

@admin.register(FilmPersonality)
class FilmPersonalityAdmin(admin.ModelAdmin):
    list_display = ('personality_name', 'title', 'date', 'created_at')
    list_filter = ('date',)
    search_fields = ('personality_name', 'title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'


@admin.register(FilmCategory)
class FilmCategoryAdmin(admin.ModelAdmin):
    list_display = ('name',)
    list_filter = ('name',)
    search_fields = ('name',)
