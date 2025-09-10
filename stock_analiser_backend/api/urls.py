
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView, HistoricalView, PredictView,StockSummaryView, FilterIndianView,PortfolioCompareView #NewsView

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("auth/login/", TokenObtainPairView.as_view(), name="login"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("historical/<str:ticker>/", HistoricalView.as_view(), name="historical"),
    path("predict/<str:ticker>/", PredictView.as_view(), name="predict"),
    # path("news/<str:ticker>/", NewsView.as_view(), name="news"),
    path("summary/<str:ticker>/", StockSummaryView.as_view(), name="stock-summary"),
    path("filter-indian/", FilterIndianView.as_view(), name="filter_indian"),
    path("portfolio-compare/", PortfolioCompareView.as_view(), name="portfolio-compare"),
]
