// Static showcase controls. No server, commerce, device controls or network calls.
document.addEventListener('DOMContentLoaded', () => {
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const nav=document.getElementById('nav-links'), menu=document.getElementById('hamburger');
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('active');menu.classList.toggle('active',open);menu.setAttribute('aria-expanded',String(open));});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('active');menu.classList.remove('active');menu.setAttribute('aria-expanded','false');}));
 const reveals=Array.from(document.querySelectorAll('[data-reveal]'));
 if(reduced||!('IntersectionObserver' in window)){reveals.forEach(e=>e.classList.add('revealed'));}
 else{const io=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('revealed');io.unobserve(target);}}),{threshold:.08});reveals.forEach(e=>io.observe(e));}
 const slides=Array.from(document.querySelectorAll('.hero-slide')),dots=Array.from(document.querySelectorAll('[data-slide]'));
 let active=0; function show(i){active=(i+slides.length)%slides.length;slides.forEach((s,j)=>{s.classList.toggle('active',j===active);s.setAttribute('aria-hidden',String(j!==active));});dots.forEach((d,j)=>{d.classList.toggle('active',j===active);d.setAttribute('aria-pressed',String(j===active));});}
 show(0);document.getElementById('slider-prev').addEventListener('click',()=>show(active-1));document.getElementById('slider-next').addEventListener('click',()=>show(active+1));dots.forEach(d=>d.addEventListener('click',()=>show(Number(d.dataset.slide))));
 const filters=Array.from(document.querySelectorAll('[data-filter]'));
 filters.forEach(f=>f.addEventListener('click',()=>{filters.forEach(x=>{x.classList.toggle('active',x===f);x.setAttribute('aria-pressed',String(x===f));});document.querySelectorAll('.product-card').forEach(c=>{c.hidden=f.dataset.filter!=='all'&&c.dataset.category!==f.dataset.filter;});}));
 const dialog=document.getElementById('preview-dialog');
 document.querySelectorAll('.preview-detail').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('preview-title').textContent=btn.dataset.title;document.getElementById('preview-description').textContent=btn.dataset.summary;dialog.showModal();}));
 document.getElementById('preview-close').addEventListener('click',()=>dialog.close());
});
