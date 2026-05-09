 // Add this at the TOP of script.js, before DOMContentLoaded
async function loadPanelContent() {
  // Global partials
  const globals = [
    { id: 'navbar-placeholder', url: 'navbar.html', selector: 'header' },
    { id: 'hero-placeholder', url: 'hero.html', selector: 'section' },
    { id: 'footer-placeholder', url: 'footer.html', selector: 'footer' }
  ];

  const panels = [
    { id: 'about-us', url: 'about-us.html', selector: '.about-page-container' },
    { id: 'our-services', url: 'services.html', selector: '.services-page-container' }, // Fixed filename
    { id: 'web-development', url: 'web-dev.html', selector: '.web-dev-container' },
    { id: 'ecommerce', url: 'ecommerce.html', selector: '.ecommerce-container' },
    { id: 'wordpress', url: 'wordpress.html', selector: '.wordpress-container' },
    { id: 'digital-marketing', url: 'digital-marketing.html', selector: '.dm-container' },
    { id: 'contact-now', url: 'contact-us.html', selector: '.contact-page-container' }
  ];

  const allFetches = [...globals, ...panels];

  const loadPromises = allFetches.map(async panel => {
    try {
      const response = await fetch(panel.url);
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      const content = doc.querySelector(panel.selector);
      const panelElement = document.getElementById(panel.id);
      
      if (content && panelElement) {
        if (panelElement.id.includes('placeholder')) {
          panelElement.replaceWith(content.cloneNode(true));
        } else {
          const panelContentWrapper = panelElement.querySelector('.panel-content');
          if (panelContentWrapper) {
            panelContentWrapper.appendChild(content.cloneNode(true));
          } else {
            panelElement.appendChild(content.cloneNode(true));
          }
        }
      }
    } catch (error) {
      console.error(`Error loading ${panel.url}:`, error);
    }
  });

  await Promise.all(loadPromises);
  return true;
}

// Modified DOMContentLoaded
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Load all panel content first
  await loadPanelContent();
  
  // 2. Then run your existing animations
  // ... [your existing heading/fade-in/canvas code] ...
  
  // 3. Initialize 3D scroll AFTER content is loaded
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    init3DHorizontalScroll(); // Call your scroll function here
  }
});
 
 
 
 document.addEventListener('DOMContentLoaded', () => {
      
      // --- Animated Heading Logic ---
      const headingText = "Welcome to Biz499 \nWhere Visionaries Thrive";
      const headingContainer = document.getElementById('animated-heading');
      const lines = headingText.split('\n');
      const charDelay = 30;

      // Build the DOM elements for the text
      lines.forEach((line, lineIndex) => {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'block whitespace-nowrap';
        const lineLength = line.length;
        
        line.split('').forEach((char, charIndex) => {
          const delay = (lineIndex * lineLength * charDelay) + (charIndex * charDelay);
          
          const span = document.createElement('span');
          span.className = 'char-anim';
          // Use non-breaking space for actual spaces
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.transitionDuration = '500ms';
          span.style.transitionDelay = `${delay}ms`;
          
          lineDiv.appendChild(span);
        });
        
        headingContainer.appendChild(lineDiv);
      });

      // Trigger the heading animation after initial 200ms delay
      setTimeout(() => {
        const allChars = headingContainer.querySelectorAll('.char-anim');
        allChars.forEach(charEl => {
          charEl.style.opacity = '1';
          charEl.style.transform = 'translateX(0)';
        });
      }, 200);


      // --- FadeIn Elements Logic ---
      const fadeElements = document.querySelectorAll('.fade-in');
      
      fadeElements.forEach(el => {
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(() => {
          el.classList.remove('opacity-0');
          el.classList.add('opacity-100');
        }, delay);
      });

      // --- Canvas Dot Animation Logic ---
      initCanvasDots();

      // --- GSAP Vertical Fade Logic ---
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        const serviceSections = gsap.utils.toArray(".service-section");
        serviceSections.forEach((section) => {
          gsap.fromTo(section, 
            { opacity: 0, y: 50 }, 
            { 
              opacity: 1, 
              y: 0, 
              duration: 1,
              scrollTrigger: {
                trigger: section,
                start: "top 70%", 
                toggleActions: "play none none reverse"
              }
          });
        });
      }

    });

    function initCanvasDots() {
      const canvas = document.getElementById('dotsCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      let width = canvas.width = window.innerWidth;
      let height = canvas.height = window.innerHeight;

      let particles = [];
      const particleSpacing = 30; // Grid spacing
      const mouse = { x: -1000, y: -1000, radius: 100 }; // Hover distortion radius
      
      // Update mouse position
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
      });

      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
      });

      class Particle {
        constructor(x, y, color) {
          this.x = x;
          this.y = y;
          this.baseX = x;
          this.baseY = y;
          this.size = 1.25; // Point sized dots
          this.color = color;
          this.density = (Math.random() * 30) + 1;
        }

        draw() {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.closePath();
          ctx.fill();
        }

        update() {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          let directionX = forceDirectionX * force * this.density;
          let directionY = forceDirectionY * force * this.density;

          if (distance < mouse.radius) {
            // Distort by repelling away from mouse
            this.x -= directionX;
            this.y -= directionY;
          } else {
            // Return to original position smoothly
            if (this.x !== this.baseX) {
              const dxBase = this.x - this.baseX;
              this.x -= dxBase / 10;
            }
            if (this.y !== this.baseY) {
              const dyBase = this.y - this.baseY;
              this.y -= dyBase / 10;
            }
          }
        }
      }

      function initParticles() {
        particles = [];
        const cols = Math.floor(width / particleSpacing);
        const rows = Math.floor(height / particleSpacing);
        
        // Colors from user prompt
        const colors = ['#604328', '#3f2433']; // Orange and Pink

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const posX = x * particleSpacing + (particleSpacing / 2);
            const posY = y * particleSpacing + (particleSpacing / 2);
            // Alternate colors loosely
            const color = colors[(x + y) % 2];
            particles.push(new Particle(posX, posY, color));
          }
        }
      }

      function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
        }
        requestAnimationFrame(animate);
      }

      initParticles();
      animate();
    }



    
// Add this to the end of script.js
function init3DHorizontalScroll() {
  const container = document.querySelector('.scroll-3d-container');
  const track = document.querySelector('.horizontal-track');
  const panels = gsap.utils.toArray('.panel-3d');
  const totalPanels = panels.length;

  if (!container || !track || panels.length === 0) return;

  // Create Navigation Dots
  const navContainer = document.createElement('div');
  navContainer.className = 'section-nav-dots';
  panels.forEach((panel, i) => {
    const dot = document.createElement('div');
    dot.className = 'nav-dot';
    dot.setAttribute('data-index', i);
    dot.addEventListener('click', () => {
      gsap.to(window, {
        scrollTo: { y: i * window.innerHeight, autoKill: false },
        duration: 1,
        ease: "power2.inOut"
      });
    });
    navContainer.appendChild(dot);
  });
  document.body.appendChild(navContainer);
  const dots = document.querySelectorAll('.nav-dot');

  // Horizontal Scroll Animation
  const scrollTween = gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth),
    ease: "none",
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      end: () => "+=" + (track.scrollWidth - window.innerWidth),
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const activeIndex = Math.min(Math.floor(progress * totalPanels), totalPanels - 1);
        dots.forEach((d, i) => d.classList.toggle('active', i === activeIndex));
      }
    }
  });

  // 3D Rotation Effect (X-Axis)
  panels.forEach((panel, i) => {
    // Entering: Rotate from 90deg to 0deg
    gsap.fromTo(panel, {
      rotateX: 90,
      opacity: 0,
      scale: 0.85
    }, {
      rotateX: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: panel,
        containerAnimation: scrollTween,
        start: "left center",
        end: "center center",
        scrub: true
      }
    });

    // Leaving: Rotate from 0deg to -90deg
    if (i < totalPanels - 1) {
      gsap.to(panel, {
        rotateX: -90,
        opacity: 10,
        scale: 0.85,
        duration: 5,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "center center",
          end: "right center",
          scrub: true
        }
      });
    }
  });
}

// Initialize after DOM loads
document.addEventListener('DOMContentLoaded', () => {
  // ... your existing code ...
  init3DHorizontalScroll();
});