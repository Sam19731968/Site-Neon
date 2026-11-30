/* Outils communs à toutes les pages du site */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hex = c => /^#[0-9a-f]{3,8}$/i.test(c) ? c : '#ffffff';
const num = i => String(i + 1).padStart(2, '0');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pageFilm = f => `film.html?id=${encodeURIComponent(f.slug)}`;
const fondFilm = f => f.image ? `style="background-image:url('${esc(f.image)}');background-position:${esc(f.cadrage || 'center')}"` : '';
const couleursFilm = f => `--c1:${hex(f.couleurs[0])};--c2:${hex(f.couleurs[1])}`;

// Taille visuelle homogène des logos : les logos hauts sont agrandis, les très larges réduits
const equilibrer = selecteur => document.querySelectorAll(selecteur).forEach(img => {
  const ajuster = () => { if (img.naturalWidth) img.style.setProperty('--k', Math.min(1.7, Math.max(0.75, Math.sqrt(3 / (img.naturalWidth / img.naturalHeight)))).toFixed(2)); };
  img.complete ? ajuster() : img.addEventListener('load', ajuster);
});

// En-tête qui se fonce au défilement, fenêtre bande-annonce, année du pied de page
const initCommun = () => {
  const entete = document.getElementById('entete');
  const majEntete = () => entete && entete.classList.toggle('fonce', scrollY > 80);
  addEventListener('scroll', majEntete, { passive: true });
  majEntete();

  const modale = document.getElementById('modale');
  const video = document.getElementById('modale-video');
  const ouvrir = id => {
    video.innerHTML = /\.(mp4|webm|mov)$/i.test(id || '')
      ? `<video src="${esc(id)}" controls autoplay playsinline></video>`
      : id
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Trailer"></iframe>`
      : `<p>The trailer for this film hasn't been added yet.</p>`;
    modale.hidden = false;
  };
  const fermer = () => { modale.hidden = true; video.innerHTML = ''; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-video]');
    if (b) ouvrir(b.dataset.video);
    if (e.target.closest('[data-fermer]')) fermer();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modale.hidden) fermer(); });

  const annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
};
