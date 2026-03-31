from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Register API
    path('api/auth/', include('users.urls')),

    # Login API (JWT)
    path('api/token/', TokenObtainPairView.as_view()),

    # Expense APIs
    path('api/', include('expenses.urls')),
]