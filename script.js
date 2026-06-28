// Nav scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  // Animated bars
  const barsEl = document.getElementById('bars');
  const barData = [40, 65, 30, 80, 55, 90, 70];
  barData.forEach((h, i) => {
    const b = document.createElement('div');
    b.className = 'bar' + (i === 5 ? ' active' : '');
    b.style.height = h + '%';
    barsEl.appendChild(b);
  });

  // Animate bars periodically
  setInterval(() => {
    const bars = barsEl.querySelectorAll('.bar');
    bars.forEach(b => {
      const rnd = Math.floor(Math.random() * 70 + 20);
      b.style.height = rnd + '%';
    });
  }, 2000);

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // CTA handler
  function handleCta() {
    const email = document.getElementById('ctaEmail').value;
    if (!email || !email.includes('@')) {
      document.getElementById('ctaEmail').style.border = '1px solid rgba(255,255,255,0.5)';
      document.getElementById('ctaEmail').placeholder = 'Please enter a valid email';
      return;
    }
    const btn = document.querySelector('.cta-btn');
    btn.textContent = '✓ Request Sent!';
    btn.style.background = '#16A34A';
    btn.style.color = '#fff';
    document.getElementById('ctaEmail').value = '';
  }

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });