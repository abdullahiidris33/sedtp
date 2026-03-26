from rest_framework.routers import DefaultRouter
from .views import StateViewSet, LocalGovernmentViewSet, SchoolViewSet

router = DefaultRouter()
router.register(r'states', StateViewSet, basename='states')
router.register(r'lgas', LocalGovernmentViewSet, basename='lgas')
router.register(r'schools', SchoolViewSet, basename='schools')

urlpatterns = router.urls