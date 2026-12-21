const form = document.getElementById('form');
const status = document.getElementById('status');

// The writing page links here with ?topic=writing, which preselects that topic.
if (new URLSearchParams(location.search).get('topic') === 'writing') form.topic.value = 'My writing';

form.addEventListener('submit', async event => {
  event.preventDefault();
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
