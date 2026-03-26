from rest_framework.routers import DefaultRouter
from .views import InfrastructureReportViewSet

router = DefaultRouter()
router.register(r'infrastructure-reports', InfrastructureReportViewSet, basename='infrastructure-reports')

urlpatterns = router.urls