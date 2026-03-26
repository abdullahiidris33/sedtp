from rest_framework.routers import DefaultRouter
from .views import GeneratedReportViewSet

router = DefaultRouter()

router.register(r'generated-reports', GeneratedReportViewSet)

urlpatterns = router.urls