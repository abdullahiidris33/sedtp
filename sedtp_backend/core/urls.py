"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

# from django.contrib import admin
# from django.urls import path, include
# from rest_framework_simplejwt.views import (
#     TokenObtainPairView,
#     TokenRefreshView,
# )

# from django.http import HttpResponse
# def home(request):
#     return HttpResponse("SEDTP Backend is Running Successfully 💪")


# urlpatterns = [
#     path('', home),

#     path('admin/', admin.site.urls),

#     # JWT Authentication
#     path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
#     path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

#     # Apps
#     path('api/accounts/', include('accounts.urls')),
#     path('api/attendance/', include('attendance.urls')),
#     path('api/audit/', include('audit.urls')),
#     path('api/finance/', include('finance.urls')),
#     path('api/hr/', include('hr.urls')), 
#     path('api/infrastructure/', include('infrastructure.urls')),
#     path('api/schools/', include('schools.urls')),
#     path('api/supervisions/', include('supervision.urls')),
#     # path('api/infrastructure/', include('infrastructure.urls')),

      



# ]

# from rest_framework import permissions
# from drf_yasg.views import get_schema_view
# from drf_yasg import openapi

# schema_view = get_schema_view(
#     openapi.Info(
#         title="SEDTP API",
#         default_version='v1',
#         description="School Education Digital Tracking Platform",
#     ),
#     public=True,
#     permission_classes=[permissions.AllowAny],
# )

# urlpatterns += [
#     path('swagger/', schema_view.with_ui('swagger')),
# ]

# from django.contrib import admin
# from django.urls import path, include
# from django.http import HttpResponse

# from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
# from rest_framework import permissions
# from drf_yasg.views import get_schema_view
# from drf_yasg import openapi


# def home(request):
#     return HttpResponse("SEDTP Backend is Running Successfully 💪")


# schema_view = get_schema_view(
#     openapi.Info(
#         title="SEDTP API",
#         default_version='v1',
#         description="School Education Digital Tracking Platform",
#     ),
#     public=True,
#     permission_classes=[permissions.AllowAny],
# )

# urlpatterns = [
#     path('', home),
#     path('admin/', admin.site.urls),

#     path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
#     path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

#     path('api/accounts/', include('accounts.urls')),
#     path('api/schools/', include('schools.urls')),
#     path('api/attendance/', include('attendance.urls')),
#     path('api/audit/', include('audit.urls')),
#     path('api/finance/', include('finance.urls')),
#     path('api/hr/', include('hr.urls')),
#     path('api/infrastructure/', include('infrastructure.urls')),
#     path('api/supervision/', include('supervision.urls')),
#     path('api/biometric/', include('biometric.urls')),
#     path('api/report/', include('reports.urls')),



#     path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
# ]
from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView


def home(request):
    return HttpResponse("SEDTP Backend is Running Successfully 💪")


urlpatterns = [
    path('', home),
    path('admin/', admin.site.urls),

    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('api/accounts/', include('accounts.urls')),
    path('api/schools/', include('schools.urls')),
    path('api/attendance/', include('attendance.urls')),
    path('api/biometric/', include('biometric.urls')),
    path('api/reports/', include('reports.urls')),
    path('api/audit/', include('audit.urls')),
    path('api/finance/', include('finance.urls')),
    path('api/hr/', include('hr.urls')),
    path('api/infrastructure/', include('infrastructure.urls')),
    path('api/supervision/', include('supervision.urls')),

    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('swagger/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]