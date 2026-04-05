from django.contrib import admin
from .models import ApuroopaChitralu, CineKatha, ArticlesOfInterest, ApuroopaChitraluCategory, ArticleCategory

@admin.register(ApuroopaChitralu)
class ApuroopaChitraluAdmin(admin.ModelAdmin):
    list_display = ('title', 'date', 'show_highlighted', 'created_at')
    list_filter = ('show_highlighted', 'date')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'

@admin.register(CineKatha)
class CineKathaAdmin(admin.ModelAdmin):
    list_display = ('title', 'date', 'event_type', 'show_highlighted', 'created_at')
    list_filter = ('show_highlighted', 'date', 'event_type')
    search_fields = ('title', 'description', 'event_type')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'

@admin.register(ArticlesOfInterest)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'is_other_author', 'show_highlighted')
    list_filter = ('category', 'is_other_author', 'show_highlighted', 'date')
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'date'


@admin.register(ApuroopaChitraluCategory)
class ApuroopaChitraluCategoryAdmin(admin.ModelAdmin):
    list_display = ('name',)
    list_filter = ('name',)
    search_fields = ('name',)

@admin.register(ArticleCategory)
class ArticleCategoryAdmin(admin.ModelAdmin):
    list_display = ('name',)
    list_filter = ('name',)
    search_fields = ('name',)
