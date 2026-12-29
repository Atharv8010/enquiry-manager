const form = document.getElementById('form');
const note = document.getElementById('note');
// Same rules as src/validate.php. The server check is the one that counts.
const rules = {
  name: v => /^[\p{L}\p{M} .'\-]{2,80}$/u.test(v) || 'Enter your name (2 to 80 letters).',
  phone: v => /^\+?\d{10,15}$/.test(v.replace(/[\s()\-]/g, '')) || 'Enter a phone number with 10 to 15 digits.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email, like name@example.com.',
  service: v => v !== '' || 'Choose a service from the list.',
  message: v => ([...v].length >= 10 && [...v].length <= 1000) || 'Write 10 to 1000 characters.'
};

function show(errors) {
  let first;
  for (const key in rules) {
    const el = form.elements[key];
    el.setAttribute('aria-invalid', Boolean(errors[key]));
    el.nextElementSibling.textContent = errors[key] || '';
    if (errors[key]) first ||= el;
  }
  first?.focus();
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = {}, errors = {};
  for (const key in rules) {
    data[key] = form.elements[key].value.trim();
    const result = rules[key](data[key]);
    if (result !== true) errors[key] = result;
  }
  show(errors);
  note.textContent = '';
  if (Object.keys(errors).length) return;
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const res = await fetch('api.php?action=create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const body = await res.json();
    show(body.errors || {});
    note.textContent = body.message;
    if (res.ok) form.reset();
  } catch {
    note.textContent = 'Could not send. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
