/* ═══════════════════════════════════════════════════════════════════ */
/* MAIN JAVASCRIPT - SHARED FUNCTIONALITY */
/* ═══════════════════════════════════════════════════════════════════ */

// Initialize AOS (Animate On Scroll) when document loads
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: window.innerWidth < 768 ? true : false,
    });
  }

  // Initialize navbar functionality
  initNavbar();
  
  // Initialize smooth scrolling
  initSmoothScroll();

  // Initialize counter animations for stats
  initCounterAnimation();

  // Initialize form validations
  initFormValidation();
});

/* ═══════════════════════════════════════════════════════════════════ */
/* NAVBAR - SCROLL EFFECT & MOBILE MENU */
/* ═══════════════════════════════════════════════════════════════════ */

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Add scroll effect to navbar
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle (class-based, not inline style)
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarNav = document.querySelector('.navbar-nav');
  const togglerIcon = navbarToggler ? navbarToggler.querySelector('i') : null;

  function closeMobileMenu() {
    if (navbarNav) navbarNav.classList.remove('nav-open');
    if (togglerIcon) {
      togglerIcon.classList.remove('fa-times');
      togglerIcon.classList.add('fa-bars');
    }
  }

  if (navbarToggler && navbarNav) {
    navbarToggler.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = navbarNav.classList.toggle('nav-open');
      if (togglerIcon) {
        if (isOpen) {
          togglerIcon.classList.remove('fa-bars');
          togglerIcon.classList.add('fa-times');
        } else {
          togglerIcon.classList.remove('fa-times');
          togglerIcon.classList.add('fa-bars');
        }
      }
    });

    // Close mobile menu when a nav link is clicked
    navbarNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close mobile menu on resize to desktop
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    });
  }

  // Active link highlighting
  const currentPath = window.location.pathname;
  const filename = currentPath.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPath || href === filename ||
        (filename === '' && (href === '/' || href === 'index.html'))) {
      link.classList.add('active');
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════ */
/* SMOOTH SCROLL FOR ANCHOR LINKS */
/* ═══════════════════════════════════════════════════════════════════ */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════════════ */
/* COUNTER ANIMATION FOR STATS */
/* ═══════════════════════════════════════════════════════════════════ */

function initCounterAnimation() {
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        animateCounter(entry.target);
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.stat-value').forEach(stat => {
    observer.observe(stat);
  });
}

function animateCounter(element) {
  const target = parseInt(element.textContent);
  const duration = 1500;
  const steps = 60;
  const stepValue = target / steps;
  let currentStep = 0;

  const timer = setInterval(() => {
    currentStep++;
    const currentValue = Math.floor(stepValue * currentStep);
    element.textContent = currentValue;

    if (currentStep >= steps) {
      element.textContent = target;
      clearInterval(timer);
    }
  }, duration / steps);
}

/* ═══════════════════════════════════════════════════════════════════ */
/* FORM VALIDATION */
/* ═══════════════════════════════════════════════════════════════════ */

function initFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
        
        // Add error visual feedback
        form.querySelectorAll('input:invalid, textarea:invalid, select:invalid').forEach(field => {
          field.style.borderColor = '#EF4444';
        });
      }
      
      form.classList.add('was-validated');
    });
  });
}

/* ═══════════════════════════════════════════════════════════════════ */
/* BUTTON HOVER EFFECTS */
/* ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
});

/* ═══════════════════════════════════════════════════════════════════ */
/* CARD HOVER LIFT EFFECT */
/* ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll(
    '.feature-card, .internship-card, .testimonial-card, .stat-card, .step-card'
  );
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
});

/* ═══════════════════════════════════════════════════════════════════ */
/* FILTER FUNCTIONALITY FOR INTERNSHIPS */
/* ═══════════════════════════════════════════════════════════════════ */

function initIntershipFilters() {
  const filterInputs = document.querySelectorAll('.filter-group select, .filter-group input');
  
  filterInputs.forEach(input => {
    input.addEventListener('change', applyFilters);
  });
}

function applyFilters() {
  const domain = document.querySelector('#domain')?.value || '';
  const duration = document.querySelector('#duration')?.value || '';
  const workMode = document.querySelector('#workMode')?.value || '';
  
  const cards = document.querySelectorAll('.internship-card');
  
  cards.forEach(card => {
    let show = true;
    
    if (domain && !card.getAttribute('data-domain')?.includes(domain)) {
      show = false;
    }
    
    if (duration && !card.getAttribute('data-duration')?.includes(duration)) {
      show = false;
    }
    
    if (workMode && !card.getAttribute('data-mode')?.includes(workMode)) {
      show = false;
    }
    
    card.style.display = show ? 'flex' : 'none';
    if (show) {
      card.style.animation = 'fadeInUp 0.4s ease-out';
    }
  });
}

// Initialize filters when page loads
document.addEventListener('DOMContentLoaded', initIntershipFilters);

/* ═══════════════════════════════════════════════════════════════════ */
/* SIDEBAR NAVIGATION FOR DASHBOARD */
/* ═══════════════════════════════════════════════════════════════════ */

function initDashboardNav() {
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
  const currentPath = window.location.pathname;
  
  sidebarLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath || 
        link.getAttribute('href')?.includes(currentPath.split('/').pop())) {
      link.classList.add('active');
    }
    
    link.addEventListener('click', function() {
      sidebarLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

document.addEventListener('DOMContentLoaded', initDashboardNav);

/* ═══════════════════════════════════════════════════════════════════ */
/* CERTIFICATE VERIFICATION */
/* ═══════════════════════════════════════════════════════════════════ */

function verifyCertificate() {
  const certId = document.querySelector('#certId')?.value;
  const resultDiv = document.querySelector('.verify-result');
  
  if (!certId) {
    showError(resultDiv, 'Please enter a certificate ID');
    return;
  }
  
  // Simulate verification (in real app, this would call an API)
  setTimeout(() => {
    // Random verification for demo
    const isValid = Math.random() > 0.3;
    
    if (isValid) {
      showSuccess(resultDiv, 'Certificate Verified Successfully!');
    } else {
      showError(resultDiv, 'Certificate not found or invalid');
    }
  }, 1000);
}

function showSuccess(element, message) {
  element.classList.remove('error');
  element.classList.add('success');
  element.innerHTML = `
    <div class="verify-result-icon">✓</div>
    <h3>Verified</h3>
    <p>${message}</p>
  `;
}

function showError(element, message) {
  element.classList.remove('success');
  element.classList.add('error');
  element.innerHTML = `
    <div class="verify-result-icon">✗</div>
    <h3>Invalid</h3>
    <p>${message}</p>
  `;
}

// Initialize certificate verification
document.addEventListener('DOMContentLoaded', function() {
  const verifyBtn = document.querySelector('[onclick="verifyCertificate()"]');
  if (verifyBtn) {
    verifyBtn.addEventListener('click', verifyCertificate);
  }
});

/* ═══════════════════════════════════════════════════════════════════ */
/* TOGGLE BETWEEN LOGIN & REGISTER */
/* ═══════════════════════════════════════════════════════════════════ */

function toggleAuthForm() {
  const authForm = document.querySelector('.auth-form-content');
  const isLogin = authForm.getAttribute('data-form') === 'login';
  
  if (isLogin) {
    // Switch to register
    authForm.setAttribute('data-form', 'register');
    authForm.innerHTML = getRegisterForm();
  } else {
    // Switch to login
    authForm.setAttribute('data-form', 'login');
    authForm.innerHTML = getLoginForm();
  }
}

function getLoginForm() {
  return `
    <div class="auth-form-header">
      <h1>Welcome Back</h1>
      <p>Sign in to your account to continue</p>
    </div>

    <div class="form-group">
      <label for="email">Email Address</label>
      <input type="email" id="email" class="form-control" placeholder="you@example.com" required>
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <input type="password" id="password" class="form-control" placeholder="••••••••" required>
    </div>

    <div class="form-group">
      <button type="submit" class="btn btn-primary btn-block">Sign In</button>
    </div>

    <div class="auth-form-toggle">
      Don't have an account? <a href="#" onclick="toggleAuthForm(); return false;">Sign Up</a>
    </div>
  `;
}

function getRegisterForm() {
  return `
    <div class="auth-form-header">
      <h1>Get Started</h1>
      <p>Create your account in seconds</p>
    </div>

    <div class="form-group">
      <label for="name">Full Name</label>
      <input type="text" id="name" class="form-control" placeholder="John Doe" required>
    </div>

    <div class="form-group">
      <label for="email">Email Address</label>
      <input type="email" id="email" class="form-control" placeholder="you@example.com" required>
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <input type="password" id="password" class="form-control" placeholder="••••••••" required>
    </div>

    <div class="form-group">
      <button type="submit" class="btn btn-primary btn-block">Create Account</button>
    </div>

    <div class="auth-form-toggle">
      Already have an account? <a href="#" onclick="toggleAuthForm(); return false;">Sign In</a>
    </div>
  `;
}

/* ═══════════════════════════════════════════════════════════════════ */
/* UTILITY FUNCTIONS */
/* ═══════════════════════════════════════════════════════════════════ */

// Download PDF simulation
function downloadCertificate() {
  alert('Certificate download initiated! In a real application, this would generate and download a PDF.');
}

// Share functionality
function shareCertificate() {
  if (navigator.share) {
    navigator.share({
      title: 'My Internship Certificate',
      text: 'Check out my verified internship certificate!',
      url: window.location.href
    }).catch(err => console.log('Error sharing:', err));
  } else {
    alert('Copy this link to share: ' + window.location.href);
  }
}

// Copy to clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert('Copied to clipboard!');
  }).catch(err => console.error('Failed to copy:', err));
}

/* ═══════════════════════════════════════════════════════════════════ */
/* DEBOUNCE FUNCTION FOR SCROLL EVENTS */
/* ═══════════════════════════════════════════════════════════════════ */

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/* ═══════════════════════════════════════════════════════════════════ */
/* PAGE TRANSITION EFFECTS */
/* ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {
  // Fade in page on load
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease-in';
    document.body.style.opacity = '1';
  }, 100);
});

/* ═══════════════════════════════════════════════════════════════════ */
/* INTERSECTION OBSERVER FOR LAZY ANIMATIONS */
/* ═══════════════════════════════════════════════════════════════════ */

const animateOnScrollElements = document.querySelectorAll('[data-animate-on-scroll]');

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      scrollObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
});

animateOnScrollElements.forEach(el => scrollObserver.observe(el));

/* ═══════════════════════════════════════════════════════════════════ */
/* EXPORT FUNCTIONS */
/* ═══════════════════════════════════════════════════════════════════ */

// Make functions available globally for inline onclick handlers
window.toggleAuthForm = toggleAuthForm;
window.verifyCertificate = verifyCertificate;
window.downloadCertificate = downloadCertificate;
window.shareCertificate = shareCertificate;
window.copyToClipboard = copyToClipboard;
window.applyFilters = applyFilters;
