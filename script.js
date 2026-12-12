// M S Construction website interactions
// Before publishing, replace the placeholder WhatsApp number below with the
// business number in international format (country code + number, digits only).
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Reveal content gently as it enters the screen.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Update the copyright year automatically.
document.querySelector('#year').textContent = new Date().getFullYear();

// Build a WhatsApp enquiry from the form fields.
document.querySelector('#enquiry-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const project = String(formData.get('project') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !phone || !project) {
    alert('Please fill in your name, phone number and project type.');
    return;
  }
  if (WHATSAPP_NUMBER.includes('X')) {
    alert('The enquiry form is ready. Before using it, add M S Construction\'s WhatsApp number in script.js.');
    return;
  }

  const enquiry = [
    'Hello M S Construction, I would like to discuss a project.',
    '',
    `Name: ${name}`,
    `My phone: ${phone}`,
    `Project type: ${project}`,
    `Project details: ${message || 'Not provided yet.'}`
  ].join('\n');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
