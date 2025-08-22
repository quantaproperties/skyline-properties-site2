
// Simple UX niceties
document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('form[action^="https://formspree.io"]');
  forms.forEach(form => {
    form.addEventListener('submit', () => {
      // Replace with your real Formspree endpoint ID
      if (form.action.includes('your-form-id')) {
        alert('Heads up: Add your real Formspree endpoint in the form action to receive submissions.');
      }
    });
  });
});
