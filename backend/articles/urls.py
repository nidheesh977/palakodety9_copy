from django.urls import path
from . import views

urlpatterns = [
    # Articles
    path('', views.ArticleListCreateAPIView.as_view(), name='article-list-create'),
    path('category/', views.ArticleCategoryListCreateAPIView.as_view(), name='article-list-create'),
    path('<int:pk>/', views.ArticleRetrieveUpdateDestroyAPIView.as_view(), name='article-detail'),
    path('apuroopa/', views.ApuroopaListCreateAPIView.as_view(), name='apuroopa-list-create'),
    path('apuroopa-category/', views.ApuroopaCategoryListCreateAPIView.as_view(), name='apuroopa-list-create'),
    path('apuroopa/<int:pk>/', views.ApuroopaRetrieveUpdateDestroyAPIView.as_view(), name='apuroopa-detail'),
    path('cinekatha/', views.CineKathaListCreateAPIView.as_view(), name='cinekatha-list-create'),
    path('cinekatha/<int:pk>/', views.CineKathaRetrieveUpdateDestroyAPIView.as_view(), name='cinekatha-detail'),
]