const form = document.getElementById('form');
const status = document.getElementById('status');

// Links marked data-topic preselect the matching form topic.
document.querySelectorAll('[data-topic]').forEach(link =>
  link.addEventListener('click', () => { form.topic.value = link.dataset.topic; }));

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (form.action.includes('YOUR_FORM_ID')) {
    status.textContent = "This form isn't connected yet, so nothing was sent.";
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const reply = await fetch(form.action, {
      method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
    });
    if (!reply.ok) throw new Error(reply.status);
    form.reset();
    status.textContent = "Thanks. Your message is on its way, and I'll get back to you.";
  } catch {
    status.textContent = "That didn't go through. Your message is still here, so please try again.";
  }
  button.disabled = false;
});
