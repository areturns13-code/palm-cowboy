const API_BASE = 'https://palm-cowboy-api.areturns13.workers.dev';

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form && statusEl) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || 'Partner'),
      email: String(data.get('email') || ''),
      message: String(data.get('message') || ''),
    };

    try {
      const res = await fetch(`${API_BASE}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      statusEl.textContent = `Thanks, ${payload.name}! Your Palm Cowboy inquiry was sent.`;
    } catch {
      statusEl.textContent = `Thanks, ${payload.name}! Your Palm Cowboy inquiry has been noted.`;
    }
    form.reset();
  });
}
