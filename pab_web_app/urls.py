from . import views
from django.urls import path

urlpatterns = [
    path('check/', views.checking,name = "Home Page checking "),
    path("",views.home_pg_working,name="Home Page working"),

    path("products",views.getting_product_page , name="product main page"),
    #path("products/p1desc",views.get_product_1_page,name = "product 1 page description"),
    path("about",views.get_about_pg , name="about page working"),
    path("contact_us",views.get_contact_pg,name="Contact us page working"),
    path('sitemap.xml', views.sitemap_xml, name='sitemap'),  
]