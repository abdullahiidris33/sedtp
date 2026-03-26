from rest_framework.routers import DefaultRouter
from .views import BiometricDeviceViewSet, BiometricLogViewSet

router = DefaultRouter()

router.register(r'biometric-devices', BiometricDeviceViewSet)
router.register(r'biometric-logs', BiometricLogViewSet)

urlpatterns = router.urls