# Biz499 Digital Agency Platform

A high-performance, dynamic, and professional Django web application for Biz499, a premier digital marketing and development agency based in Surat. The platform is designed to showcase the agency's portfolio, services, and provide an interactive user experience for prospective clients.

## Features

- **Modern UI/UX**: Built with custom animations using GSAP and Anime.js, providing a premium, interactive "WOW" factor for visitors.
- **Service Portfolios**: Dedicated pages for Web Development, Digital Marketing, Graphic Design, E-commerce, Wedding Design, and more.
- **Dynamic Contact Handling**: Django backend for securely processing user contact forms and inquiries.
- **Responsive Design**: Tailored CSS for perfect layouts across desktop, tablet, and mobile interfaces.

## Technology Stack

- **Backend**: Python, Django
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, TailwindCSS (CDN for utilities)
- **Animations**: GSAP (GreenSock), Anime.js
- **Database**: SQLite (Development)

## Local Development Setup

To run this project locally, follow these steps:

### 1. Prerequisites
Ensure you have Python installed on your system.

### 2. Clone the Repository
```bash
git clone https://github.com/tanisha0330/biz_499_dotin_Website.git
cd biz_499_dotin_Website
```

### 3. Create a Virtual Environment (Recommended)
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 4. Install Dependencies
```bash
pip install -r requirements.txt
```

### 5. Setup Local Configuration
Create a `local_settings.py` file inside the `biz499dotin/` directory to securely store your secret key (this file is git-ignored):
```python
SECRET_KEY = 'your-secure-secret-key-goes-here'
```

### 6. Run Migrations
Apply the initial database migrations:
```bash
python manage.py migrate
```

### 7. Run the Development Server
Start the Django development server:
```bash
python manage.py runserver
```
The application will now be accessible at `http://127.0.0.1:8000/`.

## Deployment
This project is configured for standard WSGI deployment. When deploying to production environments (like Hostinger, AWS, or Heroku), ensure you:
1. Provide the `SECRET_KEY` via environment variables.
2. Set `DEBUG = False` in your settings.
3. Configure your allowed hosts properly.

## Contact
**Biz499**  
Office No.: 222, Second Floor, Highfield Ascot, Vesu, Surat, India, 395007  
Email: Hello@biz499.com  
Phone: +91 79906-36954
