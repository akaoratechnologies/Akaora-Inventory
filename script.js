/* Akaora Inventory — accessible navigation, motion, gallery and WhatsApp booking */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  const header = document.querySelector('.site-header');
  const desktop = window.matchMedia('(min-width: 1131px)');
  const closeMenu = () => {
    nav?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
    menuBtn?.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  };
  menuBtn?.addEventListener('click', () => {
    const next = !nav?.classList.contains('open');
    nav?.classList.toggle('open', next);
    menuBtn.setAttribute('aria-expanded', String(next));
    menuBtn.setAttribute('aria-label', next ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', next && !desktop.matches);
  });
  document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', e => {
    if(nav?.classList.contains('open') && !nav.contains(e.target) && !menuBtn?.contains(e.target)) closeMenu();
  });
  desktop.addEventListener?.('change', closeMenu);
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Minimal section reveals; reduced-motion users see content immediately.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window && !reduced){
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
      });
    },{threshold:.065,rootMargin:'0px 0px 45px 0px'});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }else{
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
  }

  // Optional stock photography: keep a useful offline image if external hosting is unavailable.
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => {
      const fallback = img.getAttribute('data-fallback');
      img.removeAttribute('data-fallback');
      if (fallback) img.src = fallback;
    }, {once:true});
  });

  // Prefetch local pages as the visitor approaches a link, avoiding third-party links.
  const prefetched = new Set();
  function prefetch(link){
    const href = link?.getAttribute('href');
    if(!href || !/^[a-z0-9-]+\.html(?:#.*)?$/i.test(href) || prefetched.has(href)) return;
    prefetched.add(href);
    const tag = document.createElement('link');
    tag.rel = 'prefetch';tag.href=href;document.head.appendChild(tag);
  }
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('mouseenter',()=>prefetch(link),{once:true});
    link.addEventListener('focus',()=>prefetch(link),{once:true});
  });

  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', event => {
    event.preventDefault();
    if(!bookingForm.reportValidity()) return;
    const d = new FormData(bookingForm);
    const phone = String(d.get('phone') || '').replace(/[^0-9]/g,'');
    if(phone.length < 10 || phone.length > 13){
      const field=bookingForm.querySelector('[name="phone"]');
      field?.setCustomValidity('Please enter a valid mobile number.');
      field?.reportValidity();
      field?.addEventListener('input',()=>field.setCustomValidity(''),{once:true});
      return;
    }
    const message = [
      'Hello Akaora Technologies,',
      'I would like to request an Akaora Inventory bill machine booking.',
      '',
      `Name: ${d.get('name')}`,
      `Mobile: ${d.get('phone')}`,
      `Business: ${d.get('business')}`,
      `Business Type: ${d.get('type')}`,
      `City/Location: ${d.get('city')}`,
      `Quantity: ${d.get('quantity')}`,
      `Message: ${d.get('message') || 'N/A'}`,
      '',
      'Website offer shown: ₹4,999 (subject to confirmation)',
      'Website: www.akaoratechnologies.in'
    ].join('\n');
    const url='https://wa.me/919997173138?text='+encodeURIComponent(message);
    const link=document.createElement('a');
    link.href=url;link.target='_blank';link.rel='noopener noreferrer';
    document.body.appendChild(link);link.click();link.remove();
  });

  // Accessible photo zoom for the actual machine gallery.
  const gallery = document.querySelector('.machine-gallery-updated');
  if(gallery){
    const dialog = document.createElement('dialog');
    dialog.className='image-lightbox';
    dialog.setAttribute('aria-label','Billing machine image preview');
    const figure=document.createElement('figure');
    const picture=document.createElement('img');
    const title=document.createElement('figcaption');
    const close=document.createElement('button');
    close.type='button';close.className='lightbox-close';
    close.setAttribute('aria-label','Close image preview');close.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
    figure.append(picture,title);dialog.append(close,figure);document.body.append(dialog);
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close()});
    gallery.querySelectorAll('img').forEach(img=>{
      img.tabIndex=0;
      img.setAttribute('role','button');
      img.setAttribute('aria-label','View larger: '+img.alt);
      const show=()=>{
        picture.src=img.currentSrc||img.src;
        picture.alt=img.alt;
        title.textContent=img.alt;
        dialog.showModal();
        close.focus();
      };
      img.addEventListener('click',show);
      img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
    });
  }
})();
