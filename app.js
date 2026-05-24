/* -------------------------------------------------------------
   Krish's Portfolio JavaScript Logic
   Includes: Interactive Canvas Particles, Custom Cursor, Typing
   Animation, Scroll Observers, and Mobile Menu Toggles.
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initializations
  initNavbar();
  initCustomCursor();
  initTypingAnimation();
  initScrollAnimations();
  initCanvasBackground();
  initContactForm();
});

/* ==========================================================================
   2. Navbar Scroll Effects & Mobile Navigation Toggle
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('header');
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // Sticky Navbar class toggling on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Active Link highlighting by scroll position
    let currentSectionId = 'home';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  mobileNavToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    // Change menu icon between hamburger and X
    mobileNavToggle.innerHTML = isOpen 
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
  });

  // Close Mobile Menu on Nav Item Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileNavToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
      }
    });
  });
}

/* ==========================================================================
   3. Custom Cursor Glow (Desktop Only)
   ========================================================================== */
function initCustomCursor() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  // Verify the system supports hover events (mouse-based devices)
  const isHoverSupported = window.matchMedia('(hover: hover)').matches;
  if (!isHoverSupported) {
    glow.style.display = 'none';
    return;
  }

  document.addEventListener('mousemove', (e) => {
    // Smooth transform tracking
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    glow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  // Track cursor entering input elements to shrink/enlarge glow if wanted
  const interactables = document.querySelectorAll('a, button, input, textarea, .glass-card');
  interactables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      glow.style.transform = 'translate(-50%, -50%) scale(0.6)';
    });
    item.addEventListener('mouseleave', () => {
      glow.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

/* ==========================================================================
   4. Typing/Deleting Text Effect for Subheading
   ========================================================================== */
function initTypingAnimation() {
  const typedTextSpan = document.querySelector('.typed-text');
  if (!typedTextSpan) return;

  const textArray = [
    'ECE Student', 
    'Semiconductor Chip Designer', 
    'ASIC & FPGA Engineer', 
    'VLSI Physical Design Enthusiast'
  ];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000; // Delay between typing cycles
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, typingSpeed + 500);
    }
  }

  // Kickstart typing sequence
  setTimeout(type, 1000);
}

/* ==========================================================================
   5. Scroll Fade-Up Observer
   ========================================================================== */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // Viewport
      threshold: 0.1, // Trigger when 10% visible
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before screen bottom
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Stop tracking after it animates
        }
      });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: make elements instantly visible if browser doesn't support observer
    fadeElements.forEach(el => el.classList.add('visible'));
  }
}

/* ==========================================================================
   6. Interactive Canvas Circuit Particles Background
   ========================================================================== */
function initCanvasBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  // Responsive settings
  let maxParticles = 65;
  let connectionDistance = 110;

  function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Scale particle count based on screen width
    if (window.innerWidth < 768) {
      maxParticles = 25;
      connectionDistance = 80;
    } else {
      maxParticles = 75;
      connectionDistance = 120;
    }
    
    createParticles();
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      // Sluggish drift speeds for aesthetic calm
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      
      // Silicon Node aesthetic coloring: glowing active green or polysilicon gold
      this.color = Math.random() > 0.5 ? 'rgba(0, 255, 157, 0.4)' : 'rgba(255, 184, 0, 0.4)';
    }

    draw() {
      // Hollow outer via ring (PCB solder pad)
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Solder center point
      ctx.beginPath();
      ctx.arc(this.x, this.y, 0.5, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      // Re-boundary bounds
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      this.x += this.vx;
      this.y += this.vy;

      // Mouse push/pull logic
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          // Subtle gravity towards mouse representing active node interaction
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }
    }
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          // Linear alpha fade based on closeness
          const alpha = (1 - dist / connectionDistance) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          
          // ECE PCB trace style routing (90-degree copper paths)
          // Alternates routing directions to mimic multi-layer board layouts
          if ((i + j) % 2 === 0) {
            ctx.lineTo(p2.x, p1.y);
          } else {
            ctx.lineTo(p1.x, p2.y);
          }
          ctx.lineTo(p2.x, p2.y);

          ctx.strokeStyle = `rgba(0, 255, 157, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    drawConnections();
    requestAnimationFrame(animate);
  }

  // Event Listeners for Canvas
  window.addEventListener('resize', setCanvasSize);
  
  // Track mouse coordinates for nodes interaction
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Start Canvas
  setCanvasSize();
  animate();
}

/* ==========================================================================
   7. Contact Form Handling
   ========================================================================== */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  const statusDiv = document.querySelector('.form-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    // Check basics
    if (!name || !email || !message) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Visual button loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>';

    // Mock API call timer
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      // Show Success message
      showStatus('Thank you, Krish will get in touch with you shortly!', 'success');
      form.reset();
    }, 1500);
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showStatus(msg, type) {
    statusDiv.textContent = msg;
    statusDiv.className = `form-status ${type}`;
    
    // Clear status after 5s
    setTimeout(() => {
      statusDiv.style.opacity = '0';
      setTimeout(() => {
        statusDiv.style.display = 'none';
        statusDiv.style.opacity = '1';
      }, 500);
    }, 5000);
  }
}
