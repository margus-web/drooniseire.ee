document.addEventListener('DOMContentLoaded', function() {

  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 30);
  });

  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', function() {
      const item = this.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  const form = document.getElementById('kontaktivorm');
  const submitBtn = document.getElementById('submitBtn');
  if (form && submitBtn) {
    const submitLabel = submitBtn.textContent;
    const { required, sending, sent, error } = form.dataset;
    submitBtn.addEventListener('click', async () => {
      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const gotcha = form.querySelector('[name="_gotcha"]').value;
      if (gotcha) return;
      if (!name || !email) { alert(required); return; }

      submitBtn.textContent = sending;
      submitBtn.disabled = true;

      const payload = {
        access_key: '2a178af3-b59d-456f-b22e-d0445d773518',
        subject: form.elements.subject.value,
        from_name: 'drooniseire.ee',
        name, email,
        telefon: form.querySelector('[name="telefon"]').value,
        teenus: form.querySelector('[name="teenus"]').value,
        message: form.querySelector('[name="message"]').value
      };

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
          submitBtn.textContent = sent;
          submitBtn.style.background = '#2a5c32';
          form.reset();
        } else {
          throw new Error(data.message || error);
        }
      } catch (err) {
        alert(error + ': ' + err.message);
        submitBtn.textContent = submitLabel;
        submitBtn.disabled = false;
      }
    });
  }
});
