from django.urls import path
from .views import CarousalView, PopularFilmView, HighlightedArticleView, MegaMenuFilmView, ApuroopaChitraluHighlightsView, MegaMenuArticleView, CineKathaView

urlpatterns = [
    path('carousal/', CarousalView.as_view(), name='carousal'),
    path('popular-film/', PopularFilmView.as_view(), name='popular-film'),
    path('highlighted-article/', HighlightedArticleView.as_view(), name='highlighted-article'),
    path('megamenu-films/', MegaMenuFilmView.as_view(), name='megamenu-films'),
    path('megamenu-apuroopa/', ApuroopaChitraluHighlightsView.as_view(), name='megamenu-apuroopa'),
    path('megamenu-article/', MegaMenuArticleView.as_view(), name='megamenu-article'),
    path('cinekatha/', CineKathaView.as_view(), name='cinekatha')
]