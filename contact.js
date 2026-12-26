
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const subject = data.get('subject').trim();
    const service = data.get('service');
    const message = data.get('message').trim();
    const body = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`;
    const notice = document.getElementById('formNotice');
    notice.style.display = 'block';
    notice.textContent = 'Your email app will open with the message prepared. Please review and press Send.';
    window.location.href = `mailto:aziziseyar80@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
