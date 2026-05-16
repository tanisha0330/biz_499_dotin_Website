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

// Preloader Logic
document.addEventListener("DOMContentLoaded", () => {
    const counterEl = document.getElementById("loader-counter");
    
    if (counterEl) {
        let startTime = null;
        const duration = 2000; // 2 seconds

        // Lock scrolling while preloading
        document.body.style.overflow = "hidden";

        function updateLoader(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            
            // Calculate percentage based on time elapsed
            let count = Math.min((progress / duration) * 100, 100);
            
            // The text displays from 1 to 100
            let displayCount = Math.max(1, Math.floor(count));
            
            counterEl.innerText = `Loading : ${displayCount}%`;

            if (count < 100) {
                requestAnimationFrame(updateLoader);
            } else {
                // Fade out and remove preloader
                const preloaderSection = document.getElementById("preloader");
                if (preloaderSection) {
                    preloaderSection.style.opacity = '0';
                    setTimeout(() => {
                        preloaderSection.style.display = 'none';
                        document.body.style.overflow = "";
                    }, 1000); // 1s transition matching CSS
                } else {
                    document.body.style.overflow = "";
                }
            }
        }
        
        requestAnimationFrame(updateLoader);
    }
});






gsap.registerPlugin(ScrollTrigger);

// 1. Stacked Panel Logic (Parallax Stack)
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
        
        // Blur and smoothly scroll the panel as the NEXT panel scrolls over it
        if (i < panels.length - 1) {
            let stConfig = {
                trigger: panels[i + 1],
                start: "top bottom", // when the top of next panel hits the bottom of viewport
                end: "top top",      // when the top of next panel hits the top of viewport
                scrub: 1             // '1' adds a slight smooth delay to the scrub
            };

            // Animate the whole outgoing panel
            gsap.to(panel, {
                filter: "blur(20px)",
                scale: 0.95,      // Slightly shrinks to give depth
                opacity: 0.5,     // Fades out smoothly
                ease: "none",
                scrollTrigger: stConfig
            });

            // "Juggle" outgoing section content (float up and twist)
            const prevLeft = panel.querySelector('.w-2\\/5, .w-1\\/2:first-child');
            const prevRight = panel.querySelector('.w-3\\/5, .w-1\\/2:last-child');
            
            if (prevLeft) {
                gsap.to(prevLeft, {
                    y: -150,
                    rotationZ: -3,
                    rotationY: 10,
                    ease: "none",
                    scrollTrigger: stConfig
                });
            }
            if (prevRight) {
                gsap.to(prevRight, {
                    y: -250,
                    rotationZ: 3,
                    rotationY: -10,
                    ease: "none",
                    scrollTrigger: stConfig
                });
            }

            // "Juggle" incoming section content (float into place from below)
            const nextPanel = panels[i + 1];
            const nextLeft = nextPanel.querySelector('.w-2\\/5, .w-1\\/2:first-child');
            const nextRight = nextPanel.querySelector('.w-3\\/5, .w-1\\/2:last-child');
            
            if (nextLeft) {
                gsap.fromTo(nextLeft, 
                    { y: 150, rotationZ: 3, opacity: 0 },
                    { y: 0, rotationZ: 0, opacity: 1, ease: "none", scrollTrigger: stConfig }
                );
            }
            if (nextRight) {
                gsap.fromTo(nextRight, 
                    { y: 250, rotationZ: -3, opacity: 0 },
                    { y: 0, rotationZ: 0, opacity: 1, ease: "none", scrollTrigger: stConfig }
                );
            }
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

// 3D Tilt Effect on Section Contents
document.addEventListener("DOMContentLoaded", () => {
    // Select the left and right halves of the About, Services, and Contact sections
    const tiltSections = [
        { left: '#about .w-2\\/5', right: '#about .w-3\\/5' },
        { left: '#services .w-1\\/2:first-child', right: '#services .w-1\\/2:last-child' },
        { left: '#contact .w-2\\/5', right: '#contact .w-3\\/5' }
    ];

    tiltSections.forEach(section => {
        const leftEl = document.querySelector(section.left);
        const rightEl = document.querySelector(section.right);
        
        // Add a slight transition for smooth buttery movement
        if(leftEl) leftEl.style.transition = "transform 0.1s ease-out";
        if(rightEl) rightEl.style.transition = "transform 0.1s ease-out";
    });

    const mouseGlow = document.getElementById("mouse-glow");

    document.addEventListener("mousemove", (e) => {
        // Update global spotlight position
        if (mouseGlow) {
            mouseGlow.style.setProperty("--mouse-x", `${e.clientX}px`);
            mouseGlow.style.setProperty("--mouse-y", `${e.clientY}px`);
        }

        // Calculate normalized mouse coordinates (-1 to 1)
        const xAxis = (window.innerWidth / 2 - e.clientX) / (window.innerWidth / 2);
        const yAxis = (window.innerHeight / 2 - e.clientY) / (window.innerHeight / 2);

        tiltSections.forEach(section => {
            const leftEl = document.querySelector(section.left);
            const rightEl = document.querySelector(section.right);
            
            if (leftEl && rightEl) {
                // Rotate opposite to each other on the vertical axis (Y-axis) based on mouse X
                // Max rotation: 15 degrees on Y, 5 degrees on X
                leftEl.style.transform = `perspective(1000px) rotateY(${xAxis * 15}deg) rotateX(${yAxis * 5}deg)`;
                rightEl.style.transform = `perspective(1000px) rotateY(${xAxis * -15}deg) rotateX(${yAxis * 5}deg)`;
            }
        });
    });
});



