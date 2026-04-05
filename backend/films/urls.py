from django.urls import path
from . import views

urlpatterns = [
    path('', views.FilmListCreateAPIView.as_view(), name='film-list-create'),
    path('<int:pk>/', views.FilmRetrieveUpdateDestroyAPIView.as_view(), name='film-detail'),
    path('oscars/', views.OscarListCreateAPIView.as_view(), name='oscar-list-create'),
    path('oscars/<int:pk>/', views.OscarRetrieveUpdateDestroyAPIView.as_view(), name='oscar-detail'),
    path('personalities/', views.FilmPersonalityListCreateAPIView.as_view(), name='personality-list-create'),
    path('personalities/<int:pk>/', views.FilmPersonalityRetrieveUpdateDestroyAPIView.as_view(), name='personality-detail'),
    path('film-category-list/', views.FilmCategoryListCreateAPIView.as_view(), name='film-category-list-create'),

    path('test/', views.test_api),
]