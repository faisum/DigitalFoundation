// Nav scroll
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',scrollY>20);
});

// Hamburger
document.getElementById('ham').addEventListener('click',()=>{
  document.getElementById('mob').classList.toggle('open');
});
document.querySelectorAll('#mob a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mob').classList.remove('open')));

// Bar chart
const bc = document.getElementById('bchart');
[40,68,30,82,52,95,74].forEach((h,i)=>{
  const d=document.createElement('div');
  d.className='bc'+(i===5?' hi':'');
  d.style.height=h+'%';
  bc.appendChild(d);
});
setInterval(()=>{
  document.querySelectorAll('.bc').forEach(b=>{
    b.style.height=(Math.random()*70+20)+'%';
  });
},2200);

// Platform progress bars in "Why section"
const platforms = [
  {label:'Instagram', pct:94},
  {label:'LinkedIn', pct:89},
  {label:'Facebook', pct:91},

  {label:'Twitter/X', pct:83},
];
const pw = document.getElementById('prog-wrap');
if(pw){
  platforms.forEach(p=>{
    pw.innerHTML+=`
    <div class="prog-item">
      <div class="prog-top"><span class="prog-lbl">${p.label}</span><span class="prog-pct">${p.pct}% client success</span></div>
      <div class="prog-bar"><div class="prog-fill" data-w="${p.pct}"></div></div>
    </div>`;
  });
}

// Scroll reveal + progress bars + counter
const obs = new IntersectionObserver((entries)=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      setTimeout(()=>{
        e.target.classList.add('vis');
        // progress fills
        e.target.querySelectorAll('.prog-fill').forEach(f=>{
          f.style.width = f.dataset.w + '%';
        });
        // counters
        e.target.querySelectorAll('[data-target]').forEach(el=>{
          const target=+el.dataset.target;
          const prefix=el.dataset.prefix||'';
          const suffix=el.dataset.suffix||'+';
          let current=0;
          const step=target/60;
          const timer=setInterval(()=>{
            current=Math.min(current+step,target);
            el.textContent=prefix+Math.floor(current)+suffix;
            if(current>=target){
              el.textContent=prefix+target+suffix;
              clearInterval(timer);
            }
          },25);
        });
      }, i*100);
      obs.unobserve(e.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// FAQ toggle
function toggleFaq(el){
  const item=el.parentElement;
  document.querySelectorAll('.faq-item').forEach(f=>{
    if(f!==item){f.classList.remove('open');}
  });
  item.classList.toggle('open');
}

// CTA submit
function handleCta(){
  const inp=document.getElementById('ctaEmail');
  if(!inp.value||!inp.value.includes('@')){
    inp.placeholder='Please enter a valid email address';
    inp.style.border='1px solid rgba(255,255,255,.5)';
    return;
  }
  const btn=document.querySelector('.cta-sub');
  btn.textContent='✓ Audit Request Sent!';
  btn.style.background='#16A34A';
  btn.style.color='#fff';
  inp.value='';
  setTimeout(()=>{btn.textContent='Get Free Audit →';btn.style.background='#fff';btn.style.color='var(--red)';},4000);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
  });
});
