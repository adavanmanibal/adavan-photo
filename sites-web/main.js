const $ = s => document.querySelector(s);

/* Lien personnalisé des mails : ?nom=Chez%20Paul met le nom du commerce dans le titre. */
const nom = new URLSearchParams(location.search).get('nom')?.trim().slice(0, 32);
if (nom) $('#nom').textContent = nom;

const form = $('#form'), etat = $('#etat');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const b = form.querySelector('button'); b.disabled = true; etat.textContent = 'Envoi en cours…';
  try {
    const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    form.reset(); etat.textContent = 'Message envoyé. Je vous réponds par e-mail.';
  } catch { etat.textContent = "Le message n'est pas parti. Écrivez-moi à contact@adavan.fr ou appelez le 06 41 04 03 60."; }
  b.disabled = false;
});
