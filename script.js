document.addEventListener('DOMContentLoaded', () => {

    // Fetch Navbar
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (navbarPlaceholder) {
        fetch('navbar.html')
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.text();
            })
            .then(data => {
                navbarPlaceholder.innerHTML = data;
            })
            .catch(error => {
                console.error('Error loading navbar:', error);
                navbarPlaceholder.innerHTML = '<p style="color:red; text-align:center; padding: 20px;">Could not load navbar (CORS blocks local fetch). Please run via Live Server.</p>';
            });
    }

    // 1. Handle Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form Submitted:', data);
            alert('Thank you! Your message has been sent.');
            this.reset();
        });
    }

    // 2. Navigation helper for smooth scrolling
    window.scrollToSection = function(sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Also handle if we are on a different page natively via href
            window.location.href = 'main.html#' + sectionId;
        }
    };
});











gsap.registerPlugin(ScrollTrigger);

// 1. Stacked Panel Logic (No Infinite Loop)
let panels = gsap.utils.toArray(".panel");

if (panels.length > 0) {
    panels.forEach((panel, i) => {
      // Pin each panel so they stack
      ScrollTrigger.create({
        trigger: panel,
        start: "top top", 
        pin: true, 
        pinSpacing: false 
      });
      
      // Blur the panel as the NEXT panel scrolls over it
      if (i < panels.length - 1) {
        gsap.to(panel, {
            filter: "blur(20px)",
            scrollTrigger: {
                trigger: panels[i + 1],
                start: "top bottom", // when the top of next panel hits the bottom of viewport
                end: "top top",      // when the top of next panel hits the top of viewport
                scrub: true
            }
        });
      }
    });
}

// 2. Services Section Auto-Rotation Timer
const titles = gsap.utils.toArray(".service-title");
const imgs = gsap.utils.toArray(".service-img");

if (titles.length > 0 && imgs.length > 0) {
    let currentIndex = 0;
    
    // Set initial state
    gsap.set(titles, { opacity: 0.3, color: "white" });
    gsap.set(imgs, { opacity: 0, scale: 0.9 });
    
    gsap.set(titles[0], { opacity: 1, color: "#e31e24" });
    gsap.set(imgs[0], { opacity: 1, scale: 1 });
    
    setInterval(() => {
        const nextIndex = (currentIndex + 1) % titles.length;
        
        // Fade out current
        gsap.to(titles[currentIndex], { opacity: 0.3, color: "white", duration: 0.5 });
        gsap.to(imgs[currentIndex], { opacity: 0, scale: 0.9, duration: 0.5 });
        
        // Fade in next
        gsap.to(titles[nextIndex], { opacity: 1, color: "#e31e24", duration: 0.5 });
        gsap.to(imgs[nextIndex], { opacity: 1, scale: 1, duration: 0.5 });
        
        currentIndex = nextIndex;
    }, 3000); // Switch every 3 seconds
}









document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll('.service-item');
    const images = document.querySelectorAll('.service-animated-img');

    items.forEach((item, index) => {
        // Mouse Enter (Hover) Event
        item.addEventListener('mouseenter', () => {
      
            items.forEach(el => el.classList.remove('active'));
            images.forEach(img => img.classList.remove('active'));

         
            item.classList.add('active');
            if(images[index]) {
                images[index].classList.add('active');
            }
        });
    });
});



