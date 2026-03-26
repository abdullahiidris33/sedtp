from rest_framework.routers import DefaultRouter
from .views import TeacherProfileViewSet

router = DefaultRouter()
router.register(r'teacher-profiles', TeacherProfileViewSet, basename='teacher-profiles')

urlpatterns = router.urls