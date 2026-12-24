from django.contrib.auth import views as auth_views
from django.urls import path

from . import views

from urllib.parse import urlsplit

from django.conf import settings

reset_email_context = None
if settings.PUBLIC_FRONTEND_URL:
    frontend = urlsplit(settings.PUBLIC_FRONTEND_URL)
    reset_email_context = {
        "domain": frontend.netloc,
        "protocol": frontend.scheme,
    }

urlpatterns = [
    path("session/", views.session),
    path("register/", views.register),
    path("login/", views.sign_in),
    path("logout/", views.sign_out),

    path(
    "password-reset/",
    auth_views.PasswordResetView.as_view(template_name="accounts/password_reset_form.html", extra_email_context=reset_email_context,),
    name="password_reset",
    ),
    path(
        "password-reset/done/",
        auth_views.PasswordResetDoneView.as_view(template_name="accounts/password_reset_done.html",),
        name="password_reset_done",
    ),
    path(
        "password-reset/<uidb64>/<token>/",
        auth_views.PasswordResetConfirmView.as_view(template_name="accounts/password_reset_confirm.html",),
        name="password_reset_confirm",
    ),
    path(
        "password-reset/complete/",
        auth_views.PasswordResetCompleteView.as_view(template_name="accounts/password_reset_complete.html",),
        name="password_reset_complete",
    ),
]