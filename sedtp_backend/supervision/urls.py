from rest_framework.routers import DefaultRouter
from .views import SupervisionReportViewSet

router = DefaultRouter()
router.register(r'supervision-reports', SupervisionReportViewSet, basename='supervision-reports')

urlpatterns = router.urls