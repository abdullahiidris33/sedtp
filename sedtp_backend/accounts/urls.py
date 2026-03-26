# from rest_framework.routers import DefaultRouter
# from .views import UserViewSet, RoleViewSet

# router = DefaultRouter()
# router.register(r'users', UserViewSet, basename='users')
# router.register(r'roles', RoleViewSet, basename='roles')

# urlpatterns = router.urls
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, RoleViewSet, CurrentUserView

router = DefaultRouter()
router.register(r'users', UserViewSet, basename='users')
router.register(r'roles', RoleViewSet, basename='roles')

urlpatterns = [
    path('', include(router.urls)),
    path('me/', CurrentUserView.as_view(), name='current-user'),
]