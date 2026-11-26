import {textScramble} from './text-scramble.js';
document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Cerrar':'Menú';nav.classList.toggle('open',open);});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='Menú';}));
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}},{threshold:.08}):null;
document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('is-visible'));
document.querySelectorAll('[data-scramble]').forEach(el=>{if(el.hasAttribute('data-intro'))textScramble(el);else el.addEventListener('pointerenter',()=>textScramble(el));});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.project-card').forEach(card=>{card.hidden=filter!=='todos'&&card.dataset.category!==filter;if(!card.hidden)card.classList.add('is-visible');});const status=document.querySelector('#filter-status');if(status)status.textContent=document.querySelectorAll('.project-card:not([hidden])').length+' proyectos visibles';}));

// Project sections: links remain usable anchors when JavaScript is unavailable.
document.querySelectorAll('[data-project-tabs]').forEach(group => {
  const list = group.querySelector('.project-tabs');
  const tabs = [...list.querySelectorAll('a')];
  const panels = [...group.querySelectorAll('[data-tab-panel]')];
  list.setAttribute('role', 'tablist');
  function activate(tab, focus = false) {
    const id = tab.getAttribute('href').slice(1);
    panels.forEach(panel => { panel.hidden = panel.id !== id; });
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    const id = tab.getAttribute('href').slice(1);
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', id);
    const panel = panels.find(item => item.id === id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => {
      event.preventDefault();
      activate(tab);
      history.replaceState(null, '', '#' + id);
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        activate(tabs[next], true);
        history.replaceState(null, '', tabs[next].getAttribute('href'));
      }
    });
  });
  document.querySelectorAll('a[href="#registro"]').forEach(link => {
    link.addEventListener('click', () => activate(tabs[0]));
  });
  activate(tabs.find(tab => tab.getAttribute('href') === location.hash) || tabs[0]);
});
