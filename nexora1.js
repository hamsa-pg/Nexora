// MICRO-INTERACTION SOUNDS VIA WEB AUDIO API
const AudioEngine = {
  muted: false,
  ctx: null,
  init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); },
  playClick() {
    if(this.muted) return; this.init();
    let osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(1000, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.04, this.ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.08);
  },
  playHover() {
    if(this.muted) return; this.init();
    let osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(700, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.008, this.ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.04);
  }
};

function toggleSound() {
  AudioEngine.muted = !AudioEngine.muted;
  const btns = [document.getElementById('sound-toggle-btn'), document.getElementById('sound-toggle-btn-mob')];
  btns.forEach(b => { if(b) b.innerText = AudioEngine.muted ? '🔇' : '🔊'; });
}

// PRELOADER ENGINE
window.addEventListener('load', () => {
  let progress = 0, bar = document.getElementById('preload-bar'), txt = document.getElementById('preload-text');
  let interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if(progress >= 100) {
      progress = 100; clearInterval(interval);
      setTimeout(() => {
        let loader = document.getElementById('preloader');
        loader.style.transform = 'translateY(-100%)'; loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 1000);
      }, 400);
    }
    if(bar) bar.style.width = progress + '%';
    if(txt) txt.innerText = progress + '%';
  }, 60);
});

document.addEventListener("DOMContentLoaded", () => {
  // INITIALIZE LENIS SMOOTH SCROLL (global Lenis assumed from CDN)
  const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  // CUSTOM LERP CURSOR ENGINE
  const cursor = document.querySelector('.custom-cursor'), follower = document.querySelector('.custom-cursor-follower');
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if(cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
  });
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12; followerY += (mouseY - followerY) * 0.12;
    if(follower) { follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px'; }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // INTERACTION & AUDIO HOOKS
  document.querySelectorAll('.btn-sound, nav a, button, label, .faq-item summary, #contact a').forEach(target => {
    target.addEventListener('mouseenter', () => { document.body.classList.add('cursor-hover'); AudioEngine.playHover(); });
    target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    target.addEventListener('click', () => AudioEngine.playClick());
  });

  // MOUSE SPOTLIGHT GLOW INTERACTION
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      let rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--mouse-y', (e.top ? (e.clientY - rect.top) : (e.clientY - rect.y)) + 'px');
    });
  });

  // SCROLL-DRIVEN TEXT REVEAL ENGINE
  const revealElements = document.querySelectorAll('.scroll-reveal-text, .glass-card, .portfolio-card, .faq-item');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.style.opacity = "1"; entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach(el => {
    el.classList.add('scroll-reveal-text');
    revealOnScroll.observe(el);
  });

  // ACTIVE NAV LINK HIGHLIGHTER
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a, .mobile-menu a');
  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 160;
    sections.forEach(sec => {
      if (scrollPosition >= sec.offsetTop && scrollPosition < sec.offsetTop + sec.offsetHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('text-[#00AEEF]', 'font-semibold');
      if (link.getAttribute('href') === `#${currentSectionId}`) link.classList.add('text-[#00AEEF]', 'font-semibold');
    });
  });

  // LIVE TELEGRAM BOT INTEGRATION DISPATCHER
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let clientName = document.querySelector('#client-name').value;
      let clientPhone = document.querySelector('#client-phone').value;
      let clientService = document.querySelector('#client-service').value;
      let projectDesc = document.querySelector('#project-desc').value;
      
      const botToken = "8806531339:AAG6rhW3ZUL-44ueVAKTA3y1L9tkR4Y3YoE";
      const chatId = "7633560414";
      
      const messageText = `⚡ *NEXORA — NEW PROJECT BRIEF* ⚡\n\n` +
                          `👤 *Client Name:* ${clientName}\n` +
                          `📞 *Phone Number:* ${clientPhone}\n` +
                          `🛠 *Requested Service:* ${clientService.toUpperCase()}\n` +
                          `📝 *Project Description & Vision:* \n"${projectDesc}"`;
      
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
          parse_mode: 'Markdown'
        })
      })
      .then(response => {
        if (response.ok) {
          let currentLang = localStorage.getItem('nexora-lang') || 'en';
          
          // CONFETTI EFFECT
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00AEEF', '#60EFFF', '#ffffff'],
            zIndex: 10000
          });

          // CENTERED SUCCESS MODAL
          let modal = document.createElement('div');
          modal.className = "fixed inset-0 flex items-center justify-center z-[9999] bg-[#0B1020]/80 backdrop-blur-sm transition-opacity duration-500 opacity-0";
          modal.innerHTML = `
            <div class="glass-card p-10 rounded-[30px] border border-[#00AEEF] text-center shadow-2xl shadow-[#00AEEF]/20 transform scale-90 transition-transform duration-500 max-w-sm w-full mx-4">
              <div class="w-20 h-20 rounded-full bg-[#00AEEF]/20 flex items-center justify-center mx-auto mb-6 text-4xl">
                ✨
              </div>
              <h3 class="text-3xl font-bold font-heading text-white mb-3">
                ${currentLang === 'en' ? 'Success!' : 'እንኳን ደስ አሎት!'}
              </h3>
              <p class="text-[#60EFFF] font-medium text-lg mb-8 leading-relaxed">
                ${currentLang === 'en' ? `Deployed Successfully, ${clientName}!` : `በተሳካ ሁኔታ ተመዝግበዋል ${clientName}..`}
              </p>
              <button class="px-8 py-3 bg-[#00AEEF] text-white font-bold rounded-full hover:scale-105 transition-all w-full cursor-pointer btn-sound" onclick="this.closest('.fixed').remove()">
                ${currentLang === 'en' ? 'Close' : 'ዝጋ'}
              </button>
            </div>
          `;
          document.body.appendChild(modal);
          
          // Animate Modal In
          requestAnimationFrame(() => {
            modal.classList.remove('opacity-0');
            modal.querySelector('.glass-card').classList.remove('scale-90');
            modal.querySelector('.glass-card').classList.add('scale-100');
          });

          contactForm.reset();
          
          // Auto remove modal after 6 seconds
          setTimeout(() => { 
              if(document.body.contains(modal)) {
                  modal.classList.add('opacity-0');
                  modal.querySelector('.glass-card').classList.remove('scale-100');
                  modal.querySelector('.glass-card').classList.add('scale-90');
                  setTimeout(() => modal.remove(), 500);
              }
          }, 6000);

        } else {
          alert('Transmission Error. Please check your network runtime pipeline.');
        }
      })
      .catch(err => {
        console.error('System pipeline crash:', err);
        alert('Connection failed. Telegram node is unreachable.');
      });
    });
  }
});

// COMMAND PALETTE CONTROLLER ENGINE (Ctrl+K)
function toggleCommandPalette() {
  let cp = document.getElementById('command-palette');
  if(cp) {
    cp.classList.toggle('active');
    if(cp.classList.contains('active')) { document.getElementById('palette-search').focus(); AudioEngine.playClick(); }
  }
}
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); toggleCommandPalette(); }
  if (e.key === 'Escape') { let cp = document.getElementById('command-palette'); if(cp) cp.classList.remove('active'); }
});
function executeCommand(cmd) {
  document.getElementById('command-palette').classList.remove('active');
  if(cmd === 'lang-am') setLanguage('am');
  else if(cmd === 'lang-en') setLanguage('en');
  else if(cmd === 'goto-pricing') document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
  else if(cmd === 'goto-contact') document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// MULTI-LANGUAGE TRANSLATION ENGINE (AMHARIC & ENGLISH)
function setLanguage(lang) {
  document.querySelectorAll('[data-en]').forEach(el => { el.innerHTML = el.getAttribute(`data-${lang}`); });
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => { el.placeholder = el.getAttribute(`data-placeholder-${lang}`); });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if(btn.getAttribute('data-lang') === lang) { btn.classList.add('bg-[#00AEEF]', 'text-white'); btn.classList.remove('text-gray-400'); }
    else { btn.classList.remove('bg-[#00AEEF]', 'text-white'); btn.classList.add('text-gray-400'); }
  });
  if (lang === 'am') {
    document.body.classList.add('lang-am');
  } else {
    document.body.classList.remove('lang-am');
  }
  localStorage.setItem('nexora-lang', lang);
}
const savedLang = localStorage.getItem('nexora-lang') || 'en';
if(savedLang !== 'en') setTimeout(() => setLanguage(savedLang), 50);