document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const button = contactForm.querySelector('.form-submit');
      if (!button) return;
      button.textContent = 'Испратено!';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = 'Испрати порака';
        button.disabled = false;
      }, 2000);
    });
  }

  const sectionLinks = Array.from(document.querySelectorAll('nav .nav-links a'))
    .map(link => ({ link, target: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.target);

  if (sectionLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const navItem = sectionLinks.find(item => item.target === entry.target);
        if (navItem) {
          navItem.link.classList.toggle('active', entry.isIntersecting);
        }
      });
    }, { threshold: 0.55 });

    sectionLinks.forEach(item => observer.observe(item.target));
  }

  const revealElements = document.querySelectorAll('.product-card, .location-card, .story-image-side, .contact-info-item');
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
});
