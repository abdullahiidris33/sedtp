# from rest_framework.permissions import BasePermission

# class IsGovernor(BasePermission):
#     def has_permission(self, request, view):
#         return request.user.role.name == "Governor"


# class IsChairman(BasePermission):
#     def has_permission(self, request, view):
#         return request.user.role.name == "Chairman"


# class IsSecretary(BasePermission):
#     def has_permission(self, request, view):
#         return request.user.role.name == "Secretary"
from rest_framework.permissions import BasePermission


class IsGovernor(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role
            and request.user.role.name == "Governor"
        )


class IsChairman(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role
            and request.user.role.name == "Chairman"
        )


class IsSecretary(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role
            and request.user.role.name == "Secretary"
        )


class IsGovernorOrChairman(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role
            and request.user.role.name in ["Governor", "Chairman"]
        )


class IsGovernorOrSecretaryOrSSO(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role
            and request.user.role.name in ["Governor", "Secretary", "SSO"]
        )