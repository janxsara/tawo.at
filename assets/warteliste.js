// Schickt die Warteliste-Anmeldung an das Brevo-Formular und zeigt danach danke.html.
// Ohne JavaScript schickt das Formular die Daten ganz normal direkt an Brevo.
document.querySelectorAll('form[data-brevo]').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var button = form.querySelector('button[type=submit]');
    var error = form.querySelector('.form-error');
    if (error) error.hidden = true;
    if (button) button.disabled = true;

    var data = new URLSearchParams(new FormData(form));
    fetch(form.action, { method: 'POST', mode: 'no-cors', body: data })
      .then(function () {
        window.location.href = 'danke.html';
      })
      .catch(function () {
        if (button) button.disabled = false;
        if (error) error.hidden = false;
      });
  });
});
