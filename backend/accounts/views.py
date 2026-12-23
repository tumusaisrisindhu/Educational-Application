from django.contrib.auth import authenticate, get_user_model, login, logout
from django.db import IntegrityError
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.cache import never_cache
from django.views.decorators.csrf import csrf_protect
from django.views.decorators.http import require_GET, require_POST

from .forms import RegistrationForm


def user_data(user):
    if not user.is_authenticated:
        return None

    return {
        "id": str(user.pk),
        "username": user.get_username(),
        "email": user.email,
        "role": "admin" if user.is_superuser else "student",
    }


@require_GET
@never_cache
def session(request):
    return JsonResponse({
        "user": user_data(request.user),
        "csrfToken": get_token(request),
    })


@require_POST
@csrf_protect
def register(request):
    form = RegistrationForm(request.POST)
    if not form.is_valid():
        message = next(iter(form.errors.values()))[0]
        return JsonResponse({"error": message}, status=400)

    try:
        user = form.save()
    except IntegrityError:
        return JsonResponse({"error": "That username is taken."}, status=400)

    login(request, user)
    request.session.set_expiry(0)
    return JsonResponse({"user": user_data(user)}, status=201)


@require_POST
@csrf_protect
def sign_in(request):
    identity = request.POST.get("identity", "").strip()
    field = "email__iexact" if "@" in identity else "username__iexact"
    users = get_user_model().objects.filter(**{field: identity})
    names = list(users.values_list("username", flat=True)[:2])

    user = authenticate(
        request,
        username=names[0] if len(names) == 1 else "",
        password=request.POST.get("password", ""),
    )
    if user is None:
        return JsonResponse(
            {"error": "Username, email or password is incorrect."},
            status=401,
        )

    login(request, user)
    remember = request.POST.get("remember") == "true"
    request.session.set_expiry(None if remember else 0)
    return JsonResponse({"user": user_data(user)})


@require_POST
@csrf_protect
def sign_out(request):
    logout(request)
    return JsonResponse({"user": None})