{
  const d = document, b = d.body, hd = d.getElementById('hd');
  const onScroll = () => hd && hd.classList.toggle('sc', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const bg = d.querySelector('.burger');
  if (bg) bg.addEventListener('click', () => { const o = b.classList.toggle('mopen'); bg.setAttribute('aria-expanded', o); });
  d.querySelectorAll('.mnav a').forEach(a => a.addEventListener('click', () => b.classList.remove('mopen')));
  addEventListener('keydown', e => { if (e.key === 'Escape') b.classList.remove('mopen'); });

  // photos manquantes : on garde le fond de remplacement
  d.querySelectorAll('img.ph').forEach(im => {
    if (im.complete && im.naturalWidth === 0) im.remove(); else im.addEventListener('error', () => im.remove());
  });
  // le badge logo ne s'affiche que si la photo du haut manque
  d.querySelectorAll('.hero,.phero').forEach(h => {
    const im = h.querySelector('.bg img'), badge = h.querySelector('.badge');
    if (!badge) return;
    if (!im) { badge.hidden = false; return; }
    const show = () => badge.hidden = false, hide = () => badge.hidden = true;
    if (im.complete) { im.naturalWidth ? hide() : show(); } else { im.addEventListener('load', hide); im.addEventListener('error', show); }
  });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  d.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });

  d.querySelectorAll('form.devis').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const v = n => (f.elements[n] ? f.elements[n].value : '');
    const body = 'Nom : ' + v('nom') + '\nTéléphone : ' + v('tel') + '\nCommune : ' + v('ville') + '\nTravaux : ' + v('type') + '\n\n' + v('msg');
    location.href = 'mailto:vascobatiment@gmail.com?subject=' + encodeURIComponent('Demande de devis - ' + v('type')) + '&body=' + encodeURIComponent(body);
    const n = f.querySelector('.fnote'); if (n) n.textContent = "Votre messagerie s'ouvre avec la demande prête. Si rien ne s'ouvre, écrivez à vascobatiment@gmail.com ou appelez le 06 34 20 22 56.";
  }));
}
