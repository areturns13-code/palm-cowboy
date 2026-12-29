document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form && statusEl) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || 'Partner';
    statusEl.textContent = `Thanks, ${name}! Your Palm Cowboy inquiry has been noted.`;
    form.reset();
  });
}
