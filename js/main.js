(() => {
    const C = window.CASARIO, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    /* header + menu */
    const h = $('header'), b = $('.burger'); const sc = () => h.classList.toggle('solid', scrollY > 60); sc(); addEventListener('scroll', sc, { passive: true });
    b.onclick = () => { const o = h.classList.toggle('open'); b.setAttribute('aria-expanded', o) }; $$('nav a').forEach(a => a.onclick = () => { h.classList.remove('open'); b.setAttribute('aria-expanded', false) });
    addEventListener('keydown', e => { if (e.key === 'Escape') h.classList.remove('open') });
    /* imagens ausentes -> espaço reservado (nenhuma imagem substituta é usada) */
    const miss = i => i.closest('.ph')?.classList.add('missing', 'ph');
    const lg = $('#logoimg'); lg.onerror = () => lg.remove(); lg.onload = () => $('#wm').style.display = 'none';
    $$('.ph img').forEach(i => { i.addEventListener('error', () => i.closest('.ph').classList.add('miss')); if (i.complete && !i.naturalWidth && i.src) i.closest('.ph').classList.add('miss') });
    /* links configuráveis */
    const q = encodeURIComponent('CASARIO Gastrobar & Pub Colinas RS'), maps = C.mapsLink || `https://www.google.com/maps/search/?api=1&query=${q}`;
    $$('[data-maps]').forEach(a => a.href = maps);
    const ig = C.instagram; $$('[data-ig]').forEach(a => { if (ig) a.href = ig; else { a.removeAttribute('target'); a.href = '#contato'; a.title = 'Link do Instagram a configurar' } });
    const wa = (C.whatsapp || '').replace(/\D/g, '');
    $$('[data-wa]').forEach(a => { if (wa) a.href = `https://wa.me/${wa}?text=${encodeURIComponent('Olá! Gostaria de conhecer melhor o CASARIO e obter algumas informações.')}`; else a.style.display = 'none' });
    if (wa) $('.wa').style.display = 'grid';
    if (C.cardapioUrl) { const c = $('#cardapio'); c.href = C.cardapioUrl; c.target = '_blank'; c.rel = 'noopener' }
    if (C.endereco) $('#end').textContent = C.endereco;
    /* contato */
    const info = $('#info'), li = t => { const l = document.createElement('li'); l.textContent = t; info.append(l) };
    li(C.reservas || 'Informações sobre reservas em breve. Fale com a gente para saber mais.');
    (C.horarios || []).forEach(x => li(`${x.dia}: ${x.horario}`));
    if (!wa) li('WhatsApp em breve.');
    /* preços */
    if ((C.precos || []).length) { const p = $('#precos'); p.hidden = false; C.precos.forEach(x => { const d = document.createElement('div'); d.textContent = `${x.item} — ${x.valor}`; if (x.obs) { const s = document.createElement('small'); s.textContent = x.obs; d.append(s) } p.append(d) }) }
    /* eventos */
    const ev = $('#eventos'), hoje = new Date().toISOString().slice(0, 10);
    const lista = (C.eventos || []).filter(e => !e.data || e.data >= hoje).sort((a, b) => (a.data || '9').localeCompare(b.data || '9'));
    if (lista.length) lista.forEach(e => {
        const a = document.createElement('article'); a.className = 'ev'; a.dataset.r = '';
        const dt = e.data ? new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }) : '';
        a.innerHTML = `<div class="ph zoom" data-f="${e.imagem || ''}"><img src="${e.imagem || ''}" alt="" loading="lazy"></div><div class="b"><time></time><h3></h3><p></p></div>`;
        $('time', a).textContent = [dt, e.horario].filter(Boolean).join(' · '); $('h3', a).textContent = e.nome; $('p', a).textContent = e.descricao || '';
        $('img', a).alt = e.nome; $('img', a).onerror = ev => ev.target.closest('.ph').classList.add('miss');
        if (e.link || wa) { const l = document.createElement('a'); l.className = 'btn'; l.textContent = 'Mais informações'; l.target = '_blank'; l.rel = 'noopener'; l.href = e.link || `https://wa.me/${wa}?text=${encodeURIComponent('Olá! Gostaria de informações sobre: ' + e.nome)}`; $('.b', a).append(l) } ev.append(a)
    });
    else { ev.style.display = 'block'; ev.innerHTML = '<div class="empty"><p>Em breve novidades por aqui. Acompanhe nosso Instagram para ficar por dentro da programação e dos eventos.</p><a class="btn fill" data-ig target="_blank" rel="noopener">Seguir no Instagram</a></div>'; const a = $('a', ev); if (ig) a.href = ig; else a.href = '#contato' }
    /* revelar ao rolar */
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 }); $$('[data-r]').forEach(el => io.observe(el));
    /* lightbox */
    const lb = $('.lb'), li2 = $('img', lb); let it = [], ix = 0;
    const show = () => { const i = it[ix]; li2.src = i.src; li2.alt = i.alt };
    $$('#gal figure').forEach(f => f.onclick = () => { it = $$('#gal figure').filter(x => !$('.ph', x).classList.contains('miss')).map(x => $('img', x)); ix = it.indexOf($('img', f)); if (ix < 0) return; show(); lb.classList.add('on') });
    const go = d => { ix = (ix + d + it.length) % it.length; show() }, cl = () => lb.classList.remove('on');
    $('.p', lb).onclick = () => go(-1); $('.n', lb).onclick = () => go(1); $('.x', lb).onclick = cl; lb.onclick = e => { if (e.target === lb) cl() };
    addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') cl(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) });
    $('#ano').textContent = new Date().getFullYear();
    /* Schema.org (somente dados configurados) */
    const s = { "@context": "https://schema.org", "@type": "Restaurant", name: "CASARIO Gastrobar & Pub", description: "Restaurante, gastrobar e pub às margens do Rio Taquari, em Colinas/RS.", servesCuisine: ["Comida caseira", "Parrilla e brasa"], address: { "@type": "PostalAddress", addressLocality: "Colinas", addressRegion: "RS", addressCountry: "BR" } };
    if (C.endereco) s.address.streetAddress = C.endereco; if (wa) s.telephone = '+' + wa; if (ig) s.sameAs = [ig];
    const j = document.createElement('script'); j.type = 'application/ld+json'; j.textContent = JSON.stringify(s); document.head.append(j);
})();
