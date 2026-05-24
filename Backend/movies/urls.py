from rest_framework.routers import DefaultRouter
from .api_views import MovieViewSet

router = DefaultRouter()
router.register("", MovieViewSet, basename='movie')

urlpatterns = router.urls
