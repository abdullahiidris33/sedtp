from rest_framework.routers import DefaultRouter
from .views import PayrollExportViewSet

router = DefaultRouter()
router.register(r'payroll-exports', PayrollExportViewSet, basename='payroll-exports')

urlpatterns = router.urls