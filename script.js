(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  function closeMenu() {
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
    nav.classList.remove('open');
  }
  menu.addEventListener('click', () => {
    const open=menu.getAttribute('aria-expanded')==='true';
    if(open) closeMenu();
    else { menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Close navigation'); nav.classList.add('open'); }
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  window.matchMedia('(min-width:821px)').addEventListener('change',closeMenu);

  const filters=[...document.querySelectorAll('.filter')];
  const cards=[...document.querySelectorAll('.project-card')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const filter=btn.dataset.filter;
    filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    let count=0;
    cards.forEach(card=>{const match=filter==='all'||card.dataset.category.split(' ').includes(filter);card.hidden=!match;if(match)count++;});
    document.querySelector('#filter-status').textContent='Showing '+count+' projects.';
  }));
  document.querySelectorAll('.quick-links a').forEach(link=>link.addEventListener('click',()=>{
    const all=filters.find(button=>button.dataset.filter==='all');
    if(all && all.getAttribute('aria-pressed')!=='true') all.click();
  }));
  const copy=document.querySelector('.copy-email');
  const status=document.querySelector('.copy-status');
  copy.addEventListener('click',async()=>{
    const email='lcksoumya2006@gmail.com';
    try {
      if(!navigator.clipboard) throw new Error('Clipboard not available');
      await navigator.clipboard.writeText(email);
      status.textContent='Email copied.';
    } catch {
      status.textContent='Copy manually: '+email;
    }
  });
  document.querySelector('#year').textContent=String(new Date().getFullYear());
})();
