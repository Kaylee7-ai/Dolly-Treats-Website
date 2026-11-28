(() => {
const intro=document.getElementById('intro'),shell=document.querySelector('.site-shell');
document.body.classList.add('locked');
window.addEventListener('load',()=>{window.setTimeout(()=>{intro.classList.add('done');shell.classList.add('ready');document.body.classList.remove('locked')},1550)});
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');
const closeMenu=()=>{nav.classList.remove('open');toggle.classList.remove('active');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')};
toggle.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);toggle.classList.toggle('active',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -35px 0px'});items.forEach(item=>observer.observe(item))}else{items.forEach(item=>item.classList.add('visible'))}
document.getElementById('year').textContent=new Date().getFullYear();
})();