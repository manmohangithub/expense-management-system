from rest_framework.routers import DefaultRouter
from .views import ExpenseViewSet, CategoryViewSet

router = DefaultRouter()

router.register('expenses', ExpenseViewSet)
router.register('categories', CategoryViewSet)

urlpatterns = router.urls