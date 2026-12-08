// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Active nav link
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href').split('/').pop();
  if (href === path) a.classList.add('active');
});

// Contact form
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    fetch('https://formspree.io/f/xgojnbqd', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        btn.textContent = 'Message Sent';
        btn.style.background = '#8B6E52';
        setTimeout(() => {
          form.reset();
          btn.textContent = 'Send Message →';
          btn.style.background = '';
        }, 3000);
      } else {
        btn.textContent = 'Error — try email instead';
      }
    }).catch(() => {
      btn.textContent = 'Error — try email instead';
    });
  });
}

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Homepage hero slideshow
(function(){
  const root=document.querySelector('.hero-slides'); if(!root) return;
  const slides=[...root.querySelectorAll('.hero-slide')], dots=[...root.querySelectorAll('.hero-dot')];
  let i=0, timer=null; const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(n){ slides[i].classList.remove('is-active'); slides[i].setAttribute('aria-hidden','true'); slides[i].tabIndex=-1; dots[i].classList.remove('is-active');
    i=(n+slides.length)%slides.length; slides[i].classList.add('is-active'); slides[i].setAttribute('aria-hidden','false'); slides[i].tabIndex=0; dots[i].classList.add('is-active');
    const nx=slides[(i+1)%slides.length].querySelector('img'); if(nx) nx.loading='eager'; }
  function start(){ if(!reduce){ stop(); timer=setInterval(()=>show(i+1),5500);} }
  function stop(){ if(timer) clearInterval(timer); timer=null; }
  dots.forEach((d,k)=>d.addEventListener('click',e=>{e.preventDefault(); show(k); start();}));
  root.addEventListener('mouseenter',stop); root.addEventListener('mouseleave',start);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  start();
})();
