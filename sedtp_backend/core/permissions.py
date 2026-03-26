from rest_framework.permissions import BasePermission


class RoleBasedPermission(BasePermission):
    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if not user.role:
            return False

        role_name = user.role.name.lower()

        if role_name in ['Governor', 'Chairman']:
            return True

        if role_name == 'Secretary':
            return request.method in ['GET', 'POST', 'PUT', 'PATCH']

        if role_name == 'SSO':
            return request.method in ['GET', 'POST', 'PUT', 'PATCH']

        if role_name == 'Principal':
            return request.method in ['GET', 'POST', 'PUT', 'PATCH']

        if role_name == 'Teacher':
            return request.method in ['GET']

        return False