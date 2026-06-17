// Adres, na który trafi wiadomość z formularza.
// Ten token też wchodzi w find&replace przy personalizacji.
const CONTACT_EMAIL = "[EMAIL_TRENERA]";

// ===== Ikony (lucide) =====
if (window.lucide) {
  lucide.createIcons();
}

// ===== Rok w stopce =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobilne menu =====
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.innerHTML = isOpen
      ? '<svg class="icon" data-lucide="x"></svg>'
      : '<svg class="icon" data-lucide="menu"></svg>';
    if (window.lucide) lucide.createIcons();
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.innerHTML = '<svg class="icon" data-lucide="menu"></svg>';
      if (window.lucide) lucide.createIcons();
    });
  });
}

// ===== Formularz kontaktowy -> mailto =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const contactInfo = document.getElementById('contactInfo').value.trim();
    const message = document.getElementById('message').value.trim();

    const subject = `Zapytanie o trening od ${name}`;
    const body = `Imię: ${name}\nKontakt: ${contactInfo}\n\nWiadomość:\n${message}`;

    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}
