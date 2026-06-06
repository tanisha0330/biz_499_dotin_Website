from django.shortcuts import render, redirect
from django.views.decorators.http import require_POST
from .models import ContactFormEntry

def index(request):
    # Check if the form was submitted and clear the session variable
    form_submitted = request.session.pop('form_submitted', False)
    
    # Render your main.html and pass the session variable to it
    return render(request, 'main.html', {
        'form_submitted': form_submitted,
        'page_title': 'Biz499 | Official' 
    })

@require_POST
def submit_contact_form(request):
    # Extract exactly what your main.html form provides
    name = request.POST.get('name')
    email = request.POST.get('email', '')
    message = request.POST.get('message', '')

    # Save to the updated database model
    ContactFormEntry.objects.create(
        name=name, 
        email=email, 
        message=message
    )
    
    # Set a session variable upon successful form submission
    request.session['form_submitted'] = True
    
    return redirect('home')  # Redirects back to your home/index page


def home(request):
    return render(request, 'main.html')

def digital_marketing(request):
    return render(request, 'services/digital-marketing.html')

def ecommerce(request):
    return render(request, 'services/ecommerce.html')

def graphics(request):
    return render(request, 'services/graphics-designing.html')

def website_design(request):
    return render(request, 'services/website-design.html')

def website_development(request):
    return render(request, 'services/website-development.html')

def location(request):
    return render(request, 'location.html')

def careers(request):
    return render(request, 'careers.html')

def wedding_design(request):
    return render(request, 'services/wedding-design.html')

def wordpress_development(request):
    return render(request, 'services/wordpress-development.html')

def dentists(request):
    return render(request, 'services/dentists.html')

def startups(request):
    return render(request, 'services/startups.html')

def healthcare(request):
    return render(request, 'services/healthcare.html')

def ca(request):
    return render(request, 'services/ca.html')

def chemical(request):
    return render(request, 'services/chemical.html')

def manufacturing(request):
    return render(request, 'services/manufacturing.html')

def agency_ecommerce(request):
    return render(request, 'services/agency-ecommerce.html')

def budget_ecommerce(request):
    return render(request, 'services/budget-ecommerce.html')