from django.shortcuts import render
from django.http import HttpResponse
from django.template import loader

# Create your views here.
def checking(request):
    return HttpResponse("Okay we are getting response from home page route")


def home_pg_working(request):
    get_temp = loader.get_template("home_pg.html")
    return HttpResponse(get_temp.render())

def getting_product_page(request):
    get_temp = loader.get_template("products.html")
    return HttpResponse(get_temp.render())

def get_product_1_page(request):
    get_temp = loader.get_template("product1.html")
    return HttpResponse(get_temp.render())

def get_about_pg(request):
    get_temp = loader.get_template("about.html")
    return HttpResponse(get_temp.render())

def get_contact_pg(request):
    get_temp = loader.get_template("contact.html")
    return HttpResponse(get_temp.render())

def sitemap_xml(request):
    xml = """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://prathameshghure26.pythonanywhere.com/</loc></url>
  <url><loc>https://prathameshghure26.pythonanywhere.com/products/</loc></url>
  <url><loc>https://prathameshghure26.pythonanywhere.com/about/</loc></url>
  <url><loc>https://prathameshghure26.pythonanywhere.com/contact_us/</loc></url>
</urlset>"""
    return HttpResponse(xml, content_type="application/xml")