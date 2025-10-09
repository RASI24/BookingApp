from django.urls import path
from accounts import views as userview

urlpatterns = [
    path('register/',userview.RegisterView.as_view())
]
