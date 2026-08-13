const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [
      { id: 'name', message: 'Please enter your name.' },
      { id: 'email', message: 'Please enter a valid email address.' },
      { id: 'message', message: 'Please enter a message.' }
    ];

    let valid = true;

    fields.forEach(({id, message}) => {
      const field = document.getElementById(id);
      const error = document.getElementById(`${id}-error`);
      let errorText = '';

      if (!field.value.trim()) {
        errorText = message;
      } else if (id === 'email' && !field.validity.valid) {
        errorText = 'Please enter a valid email address.';
      }

      error.textContent = errorText;
      field.setAttribute('aria-invalid', errorText ? 'true' : 'false');
      if (errorText) valid = false;
    });

    if (!valid) {
      status.textContent = 'Please correct the highlighted fields and try again.';
      return;
    }

    status.textContent = 'Thank you! Your message has been validated successfully. Connect the form to a backend or form service to receive submissions.';
    form.reset();
    document.querySelectorAll('.error').forEach((el) => el.textContent = '');
  });
}
