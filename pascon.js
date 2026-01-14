// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// WhatsApp Integration
const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) {
  whatsappBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Replace with your WhatsApp Business number (format: country code + number without + or spaces)
    const phoneNumber = '1234567890'; // Example: '911234567890' for India
    const message = encodeURIComponent('Hello PASCON! I would like to inquire about your services.');
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
  });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const statusDiv = document.getElementById('status');
const btnText = document.querySelector('.btn-text');
const btnLoading = document.querySelector('.btn-loading');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    statusDiv.textContent = '';
    statusDiv.className = 'status-message';

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      // Reset button state
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';

      if (res.ok) {
        statusDiv.textContent = result.message;
        statusDiv.className = 'status-message success';
        contactForm.reset();

        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          statusDiv.style.display = 'none';
        }, 5000);
      } else {
        statusDiv.textContent = result.message || 'Failed to send message. Please try again.';
        statusDiv.className = 'status-message error';
      }
    } catch (error) {
      console.error('Error:', error);
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
      statusDiv.textContent = 'Network error. Please check your connection and try again.';
      statusDiv.className = 'status-message error';
    }
  });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offsetTop = target.offsetTop - 60; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
  }
});

// Newsletter subscription (optional)
const newsletterForm = document.querySelector('.newsletter');
if (newsletterForm) {
  const newsletterBtn = newsletterForm.querySelector('button');
  const newsletterInput = newsletterForm.querySelector('input');

  newsletterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = newsletterInput.value;
    if (email && email.includes('@')) {
      alert('Thank you for subscribing! You will receive updates from PASCON.');
      newsletterInput.value = '';
    } else {
      alert('Please enter a valid email address.');
    }
  });
}
