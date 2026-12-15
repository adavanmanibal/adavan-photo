/* Devanture d'essai : le visiteur met son nom sur l'enseigne.
   Dans un mail, on peut l'ouvrir déjà remplie : ?nom=Chez%20Paul&metier=restaurant */
const METIERS = {
  restaurant: { f: '#0d5a46', s: '#c3281f', titre: 'La table est prête.', btn: 'Réserver une table', l: [['Menu du midi', 'voir la carte'], ['Horaires', 'à jour'], ['Nous trouver', 'plan et accès']] },
  boutique: { f: '#2747b0', s: '#d9486e', titre: 'Poussez la porte.', btn: 'Voir les nouveautés', l: [['Nos rayons', 'en photos'], ['Horaires', 'à jour'], ['Nous trouver', 'plan et accès']] },
  artisan: { f: '#8c2f1b', s: '#1b2440', titre: 'Du travail bien fait, près de chez vous.', btn: 'Demander un devis', l: [['Nos chantiers', 'en photos'], ['Zone', 'Indre-et-Loire'], ['Nous appeler', 'en un geste']] }
};
const $ = s => document.querySelector(s);
const dev = $('#essai-dev'), champ = $('#nom');
const nomme = () => {
  const n = champ.value.trim() || 'Votre commerce';
  $('#essai-nom').textContent = n; $('#mini-nom').textContent = n;
};
const metier = m => {
  const d = METIERS[m]; if (!d) return;
  dev.style.setProperty('--f', d.f); dev.style.setProperty('--s', d.s);
  $('#mini-titre').textContent = d.titre; $('#mini-btn').textContent = d.btn;
  $('#mini-liste').replaceChildren(...d.l.map(([a, b]) => {
    const li = document.createElement('li');
    for (const t of [a, b]) { const s = document.createElement('span'); s.textContent = t; li.append(s); }
    return li;
  }));
};
champ.addEventListener('input', nomme);
document.querySelectorAll('[name=metier]').forEach(r => r.addEventListener('change', () => metier(r.value)));
const q = new URLSearchParams(location.search);
if (q.get('nom')) champ.value = q.get('nom').slice(0, 32);
const m = Object.hasOwn(METIERS, q.get('metier') || '') ? q.get('metier') : 'restaurant';
$(`[name=metier][value=${m}]`).checked = true;
metier(m); nomme();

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
