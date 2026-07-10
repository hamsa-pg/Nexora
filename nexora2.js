function setLanguage(lang) {
  document.querySelectorAll('.lang-text').forEach(el => {
     if (el.getAttribute(`data-${lang}`)) {
         el.innerHTML = el.getAttribute(`data-${lang}`);
     }
  });
  if(lang === 'en') {
     document.getElementById('btn-en').classList.add('text-white', 'font-bold');
     document.getElementById('btn-amh').classList.remove('text-white', 'font-bold');
  } else {
     document.getElementById('btn-amh').classList.add('text-white', 'font-bold');
     document.getElementById('btn-en').classList.remove('text-white', 'font-bold');
  }
}

function showComingSoon() {
  const isAmh = document.getElementById('btn-amh').classList.contains('text-white');
  if(isAmh) {
      alert("በቅርቡ ይጠብቁ!");
  } else {
      alert("Coming Soon!");
  }
}

function openLightbox(imgSrc) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  lightboxImg.src = imgSrc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(event, forceClose = false) {
  if (forceClose || event.target.id === 'lightbox') {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      document.getElementById('lightbox-image').src = '';
    }, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage('en');

  const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  revealElements.forEach(el => revealOnScroll.observe(el));

  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      let rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--mouse-y', (e.top ? (e.clientY - rect.top) : (e.clientY - rect.y)) + 'px');
    });
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const emptyState = document.getElementById('empty-state');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
         b.classList.remove('active', 'text-white');
         b.classList.add('text-gray-400');
      });
      btn.classList.add('active', 'text-white');
      btn.classList.remove('text-gray-400');

      const filterValue = btn.getAttribute('data-filter');
      let visibleCount = 0;

      portfolioItems.forEach(item => {
        const matches = filterValue === 'all' || item.getAttribute('data-category') === filterValue;
        
        if (matches) {
          item.classList.remove('hidden-item');
          setTimeout(() => { item.style.position = 'relative'; }, 50);
          visibleCount++;
        } else {
          item.classList.add('hidden-item');
          setTimeout(() => { 
            if(item.classList.contains('hidden-item')) item.style.position = 'absolute'; 
          }, 400); 
        }
      });

      setTimeout(() => {
        if(visibleCount === 0) {
          emptyState.style.display = 'block';
        } else {
          emptyState.style.display = 'none';
        }
        lenis.resize();
      }, 450);
    });
  });

  const navbar = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
      navbar.classList.add('py-2');
      navbar.classList.remove('py-0');
      navbar.style.background = 'rgba(11, 16, 32, 0.9)';
    } else {
      navbar.classList.remove('py-2');
      navbar.classList.add('py-0');
      navbar.style.background = 'rgba(11, 16, 32, 0.75)';
    }
  });
});