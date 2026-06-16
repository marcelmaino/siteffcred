/* ===========================================================
   FF Cred — Header / Footer compartilhados + interações de UI
   Injeta o cabeçalho e rodapé em todas as páginas para manter
   consistência. A página ativa é definida em <body data-page="...">.
   =========================================================== */
(function () {
  const PAGE = document.body.getAttribute('data-page') || '';

  const PHONE = '0800 800 5934';
  const PHONE2 = '(54) 2106 5934';
  const EMAIL = 'contato@ffcred.com';
  const CITY = 'Itajaí-SC';
  const WHATS = 'https://wa.me/555421065934';

  const NAV = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'quem-somos', label: 'Quem somos', href: 'quem-somos.html' },
    { id: 'solucoes', label: 'Soluções', href: 'solucoes.html' },
    { id: 'legal', label: 'Atendimento Legal', href: 'atendimento-legal.html' },
    { id: 'blog', label: 'Blog', href: 'blog.html' },
  ];

  const LOGO = `
    <a href="index.html" class="flex items-center gap-3 group" aria-label="FF Cred — página inicial">
      <img src="assets/img/logo.webp" alt="FF Cred" class="w-auto h-8">
    </a>`;

  function navItems(extraClass) {
    return NAV.map(
      (n) =>
        `<a href="${n.href}" class="nav-link ${extraClass || ''} ${
          n.id === PAGE ? 'active text-white' : 'text-white/75 hover:text-white'
        } text-[15px] font-medium transition-colors">${n.label}</a>`
    ).join('');
  }

  /* ----------------------------- HEADER ----------------------------- */
  const headerHTML = `
  <div class="hidden md:block bg-forest-900 text-white/70">
    <div class="mx-auto flex max-w-content items-center justify-between px-6 py-2 text-[13px]">
      <div class="flex items-center gap-6">
        <a href="mailto:${EMAIL}" class="flex items-center gap-2 hover:text-gold transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11z" stroke="currentColor" stroke-width="1.6"/><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          ${EMAIL}
        </a>
        <span class="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" stroke-width="1.6"/></svg>
          ${CITY}
        </span>
      </div>
      <a href="tel:08008005934" class="flex items-center gap-2 hover:text-gold transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 4h3l1.5 5-2 1.5a12 12 0 005.5 5.5l1.5-2 5 1.5v3a2 2 0 01-2.2 2A16 16 0 013 6.2 2 2 0 015 4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        ${PHONE}
      </a>
    </div>
  </div>

  <div class="site-header fixed left-0 right-0 top-0 z-50 md:top-[37px]">
    <div class="mx-auto max-w-content px-4 md:px-6">
      <div class="mt-3 flex items-center justify-between rounded-pill bg-forest/85 px-5 py-3 backdrop-blur-md ring-1 ring-white/10 md:px-7">
        ${LOGO}
        <nav class="hidden items-center gap-8 lg:flex">${navItems()}</nav>
        <div class="flex items-center gap-3">
          <a href="contato.html" class="btn btn-gold hidden sm:inline-flex text-sm py-2.5 px-5">
            Contato <span class="btn-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </a>
          <button id="menuOpen" class="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white lg:hidden" aria-label="Abrir menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Mobile drawer -->
  <div id="mobileOverlay" class="fixed inset-0 z-[60] hidden bg-ink/60 backdrop-blur-sm"></div>
  <aside id="mobilePanel" class="mobile-panel fixed right-0 top-0 z-[70] flex h-full w-[86%] max-w-sm flex-col bg-forest px-7 py-7 lg:hidden">
    <div class="flex items-center justify-between">
      ${LOGO}
      <button id="menuClose" class="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white" aria-label="Fechar menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <nav class="mt-10 flex flex-col gap-1">
      ${NAV.map(
        (n) =>
          `<a href="${n.href}" class="border-b border-white/10 py-4 text-lg font-medium ${
            n.id === PAGE ? 'text-gold' : 'text-white/80'
          }">${n.label}</a>`
      ).join('')}
    </nav>
    <a href="contato.html" class="btn btn-gold mt-8 justify-center">Falar com a FF Cred
      <span class="btn-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a>
    <div class="mt-auto space-y-2 pt-8 text-sm text-white/60">
      <p>${EMAIL}</p>
      <p>${PHONE} · ${PHONE2}</p>
      <p>${CITY}</p>
    </div>
  </aside>`;

  const header = document.getElementById('site-header');
  if (header) header.innerHTML = headerHTML;

  /* ----------------------------- FOOTER ----------------------------- */
  const footerHTML = `
  <div class="relative overflow-hidden bg-forest-900 text-white">
    <div class="glow" style="width:480px;height:480px;background:#34d8c4;top:-160px;right:-120px;opacity:.12"></div>
    <div class="absolute top-0 left-0 w-full h-full z-0 bg-[url('assets/img/footer.png')] bg-cover bg-center opacity-[0.05]"></div>
    <div class="relative mx-auto max-w-content px-6 pt-20 pb-10">
      <div class="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          ${LOGO}
          <p class="mt-6 max-w-xs text-[15px] leading-relaxed text-white/65">
            Tecnologia e eficiência que transformam o transporte rodoviário. Criamos soluções que vão além da burocracia.
          </p>
          <div class="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <span class="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold font-extrabold text-xs">ISO</span>
            <span class="text-sm text-white/75">Empresa certificada <strong class="text-white">ISO 9001</strong></span>
          </div>
        </div>
        <div>
          <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-gold">Navegue</h3>
          <ul class="mt-5 space-y-3 text-[15px] text-white/70">
            <li><a href="index.html" class="hover:text-white transition-colors">Home</a></li>
            <li><a href="quem-somos.html" class="hover:text-white transition-colors">Quem somos</a></li>
            <li><a href="solucoes.html" class="hover:text-white transition-colors">Soluções</a></li>
            <li><a href="blog.html" class="hover:text-white transition-colors">Blog</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-gold">Soluções</h3>
          <ul class="mt-5 space-y-3 text-[15px] text-white/70">
            <li><a href="solucoes.html#ciot" class="hover:text-white transition-colors">Emissão de CIOT</a></li>
            <li><a href="solucoes.html#tag-pedagio" class="hover:text-white transition-colors">Tag Pedágio – VPO</a></li>
            <li><a href="solucoes.html#ff-saude" class="hover:text-white transition-colors">FF Saúde</a></li>
            <li><a href="solucoes.html#documentos" class="hover:text-white transition-colors">Pontos de Apoio</a></li>
            <li><a href="solucoes.html#abastecimento" class="hover:text-white transition-colors">Rede Credenciada</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-gold">Contato</h3>
          <ul class="mt-5 space-y-3 text-[15px] text-white/70">
            <li><a href="mailto:${EMAIL}" class="hover:text-white transition-colors">${EMAIL}</a></li>
            <li><a href="tel:08008005934" class="hover:text-white transition-colors">${PHONE}</a></li>
            <li><a href="tel:5421065934" class="hover:text-white transition-colors">${PHONE2}</a></li>
            <li>${CITY}</li>
          </ul>
          <div class="mt-5 flex gap-3">
            ${['instagram', 'facebook', 'linkedin'].map(socialIcon).join('')}
          </div>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row">
        <p>Grupo FF © 2025. Todos os direitos reservados.</p>
        <div class="flex items-center gap-6">
          <a href="politica-de-privacidade.html" class="hover:text-white transition-colors">Política de Privacidade</a>
          <a href="termos-e-condicoes.html" class="hover:text-white transition-colors">Termos e Condições</a>
        </div>
      </div>
    </div>
  </div>`;

  function socialIcon(net) {
    const paths = {
      instagram:
        '<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
      facebook:
        '<path d="M14 8h2V5h-2.5C11.5 5 10 6.5 10 8.6V10H8v3h2v6h3v-6h2.2l.4-3H13V8.8c0-.5.4-.8.9-.8H14z" fill="currentColor"/>',
      linkedin:
        '<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M7 10v6M7 7.5v.01M11 16v-3.2c0-1 .8-1.8 1.8-1.8s1.7.8 1.7 1.8V16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    };
    return `<a href="#" aria-label="${net}" class="grid h-10 w-10 place-items-center rounded-full bg-white/8 text-white/70 ring-1 ring-white/10 transition-colors hover:bg-gold hover:text-ink"><svg width="18" height="18" viewBox="0 0 24 24" fill="none">${paths[net]}</svg></a>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = footerHTML;

  /* --------- Botão flutuante WhatsApp --------- */
  const whats = document.createElement('a');
  whats.href = WHATS;
  whats.target = '_blank';
  whats.rel = 'noopener';
  whats.setAttribute('aria-label', 'Falar no WhatsApp');
  whats.className =
    'fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-pill bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105';
  whats.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 .9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.1.3.7 1.1 1.5 1.8 1 .9 1.8 1.1 2.1 1.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.3.1.7-.1 1.2z"/></svg><span class="hidden sm:inline">Fale conosco</span>`;
  document.body.appendChild(whats);

  /* ----------------------------- COMPORTAMENTO ----------------------------- */
  // Header: esconde ao descer, mostra ao subir + fundo ao rolar
  const headerEl = document.querySelector('.site-header');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle('scrolled', y > 40);
      if (y > lastY && y > 320) headerEl.classList.add('hide');
      else headerEl.classList.remove('hide');
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile drawer
  const overlay = document.getElementById('mobileOverlay');
  const panel = document.getElementById('mobilePanel');
  const open = () => {
    overlay.classList.remove('hidden');
    requestAnimationFrame(() => panel.classList.add('open'));
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    panel.classList.remove('open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  };
  document.getElementById('menuOpen')?.addEventListener('click', open);
  document.getElementById('menuClose')?.addEventListener('click', close);
  overlay?.addEventListener('click', close);

  // Acordeões (FAQ / Soluções)
  document.addEventListener('click', (e) => {
    const head = e.target.closest('[data-accordion-head]');
    if (!head) return;
    const item = head.closest('.accordion-item');
    const group = item.closest('[data-accordion-group]');
    if (group && !item.classList.contains('open')) {
      group
        .querySelectorAll('.accordion-item.open')
        .forEach((i) => i.classList.remove('open'));
    }
    item.classList.toggle('open');
  });

  // Ano dinâmico (se existir)
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
