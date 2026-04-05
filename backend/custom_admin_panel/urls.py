from django.urls import path
from . import views

app_name = 'custom_admin'

urlpatterns = [
    path('login/', views.CustomLoginView.as_view(), name='login'),
    path('logout/', views.custom_logout_view, name='logout'),
    path('', views.dashboard, name='dashboard'),
    path('<str:app_label>/<str:model_name>/', views.GenericListView.as_view(), name='model_list'),
    path('<str:app_label>/<str:model_name>/add/', views.GenericCreateView.as_view(), name='model_add'),
    path('<str:app_label>/<str:model_name>/<int:pk>/change/', views.GenericUpdateView.as_view(), name='model_change'),
    path('<str:app_label>/<str:model_name>/<int:pk>/delete/', views.GenericDeleteView.as_view(), name='model_delete'),
]
