from django.urls import path
from . import views
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('register/', views.register, name = 'register'),
    path('tasks/', views.all_tasks),
    path('add-task/', views.add_task),
    path('delete/<int:id>/', views.delete_task),
    path('update/<int:id>/', views.update_task),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('dashboard/', views.dashboard)
]