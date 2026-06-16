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

  // Zamknij menu po kliknięciu linku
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

    const subject = `Zapytanie o stronę od ${name}`;
    const body = `Imię: ${name}\nKontakt: ${contactInfo}\n\nWiadomość:\n${message}`;

    const mailtoLink = `mailto:franciszekmojsak@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}
