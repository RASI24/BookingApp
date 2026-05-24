from django.urls import path, include
from accounts import views as userview
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # User auth
    path('register/', userview.RegisterView.as_view()),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Movies & bookings
    path('movies/', include('movies.urls')),
    path('bookings/', include('bookings.urls')),
]
