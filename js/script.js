/* ---------- Loader ---------- */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hidden'),500);
});

/* ---------- Scroll progress + navbar + backtop ---------- */
const header=document.getElementById('siteHeader');
const progress=document.getElementById('progress');
const backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>{
  const st=window.scrollY;
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(st/h*100)+'%';
  header.classList.toggle('scrolled', st>60);
  backTop.classList.toggle('show', st>500);
});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ---------- Mobile menu ---------- */
const burger=document.getElementById('burger');
const mobileMenu=document.getElementById('mobileMenu');
burger.addEventListener('click',()=>{
  const isActive=burger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  burger.setAttribute('aria-expanded', isActive);
});
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  burger.classList.remove('active'); mobileMenu.classList.remove('active');
  burger.setAttribute('aria-expanded','false');
}));

/* ---------- Intersection Observer reveals ---------- */
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
},{threshold:.15});
document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el=>io.observe(el));

/* ---------- Services — interactive editorial list ---------- */
const serviceItems=document.querySelectorAll('.service-item');
const servicesImg=document.getElementById('servicesImg');
const servicesFrame=document.getElementById('servicesVisual');

function setService(item){
  serviceItems.forEach(i=>i.classList.remove('active'));
  item.classList.add('active');
  const img=item.dataset.img;
  if(!img){
    servicesFrame.classList.add('show-placeholder');
    return;
  }
  servicesFrame.classList.remove('show-placeholder');
  servicesImg.classList.add('fade');
  setTimeout(()=>{
    servicesImg.src=img;
    servicesImg.alt=item.querySelector('.s-name').textContent;
    servicesImg.classList.remove('fade');
  },250);
}
serviceItems.forEach(item=>{
  item.addEventListener('click',()=>setService(item));
  item.addEventListener('mouseenter',()=>setService(item));
});

/* ---------- Gallery data + masonry + filter ---------- */
const galleryData = [
    {cat:'hair',h:340,img:'images/hair1.jpeg'},
    {cat:'hair',h:300,img:'images/hair2.jpeg'},
    {cat:'hair',h:360,img:'images/hair3.jpeg'},
    {cat:'hair',h:320,img:'images/hair4.jpeg'},
    {cat:'hair',h:350,img:'images/hair6.jpeg'},
    {cat:'hair',h:300,img:'images/hair7.jpeg'},
    {cat:'nails',h:280,img:'images/ongle1.jpeg'},
    {cat:'nails',h:300,img:'images/ongle2.jpeg'},
    {cat:'skin',h:320,img:'images/skin.jpeg'},
    {cat:'skin',h:350,img:'images/skin2.jpeg'},
    {cat:'skin',h:300,img:'images/skin3.jpeg'},
    {cat:'skin',h:300,img:'images/skin4.jpeg'},
    {cat:'skin',h:330,img:'images/botox.jpg'},
    {cat:'skin',h:310,img:'images/medcin.jpeg'},
    {cat:'spa',h:340,img:'images/massage.jpeg'},
    {cat:'bridal',h:350,img:'images/brid.jpeg'},
];
const masonry=document.getElementById('masonry');
galleryData.forEach((g,i)=>{
  const div=document.createElement('div');
  div.className='masonry-item show';
  div.dataset.cat=g.cat;
  div.innerHTML = `
<img src="${g.img}" loading="lazy" alt="RENÉVA" style="height:${g.h}px;object-fit:cover;">
<div class="zoom-tag">
<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
</div>`;
  div.addEventListener('click',()=>openLightbox(i));
  masonry.appendChild(div);
});
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.masonry-item').forEach(item=>{
      const show = f==='all' || item.dataset.cat===f;
      item.classList.toggle('show', show);
      item.classList.toggle('hide', !show);
    });
  });
});

/* ---------- Lightbox ---------- */
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lbImg');
let currentIndex=0;
function openLightbox(i){
  currentIndex=i;
  updateLightbox();
  lightbox.classList.add('active');
}
function updateLightbox(){
  lbImg.src = galleryData[currentIndex].img;
}
document.getElementById('lbClose').addEventListener('click',()=>lightbox.classList.remove('active'));
document.getElementById('lbNext').addEventListener('click',()=>{currentIndex=(currentIndex+1)%galleryData.length;updateLightbox();});
document.getElementById('lbPrev').addEventListener('click',()=>{currentIndex=(currentIndex-1+galleryData.length)%galleryData.length;updateLightbox();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.classList.remove('active');});
document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('active'))return;
  if(e.key==='Escape')lightbox.classList.remove('active');
  if(e.key==='ArrowRight')document.getElementById('lbNext').click();
  if(e.key==='ArrowLeft')document.getElementById('lbPrev').click();
});

/* ---------- Videos: cinematic autoplay loops with pause/play control ---------- */
document.querySelectorAll('.video-card').forEach(card=>{
  const video=card.querySelector('video');
  const btn=card.querySelector('.play-btn');
  video.play().catch(()=>{});
  btn.addEventListener('click',()=>{
    if(video.paused){ video.play(); btn.classList.remove('paused'); }
    else{ video.pause(); btn.classList.add('paused'); }
  });
});

/* ---------- Testimonial rotator ---------- */
const testiQuotes=document.querySelectorAll('.testi-quote');
const testiDots=document.querySelectorAll('.dot');
let testiIndex=0, testiTimer;
function showTesti(i){
  testiQuotes.forEach(q=>q.classList.remove('active'));
  testiDots.forEach(d=>d.classList.remove('active'));
  testiQuotes[i].classList.add('active');
  testiDots[i].classList.add('active');
  testiIndex=i;
}
function nextTesti(){ showTesti((testiIndex+1)%testiQuotes.length); }
function startTestiAuto(){ testiTimer=setInterval(nextTesti,5500); }
testiDots.forEach(d=>d.addEventListener('click',()=>{
  showTesti(parseInt(d.dataset.i));
  clearInterval(testiTimer); startTestiAuto();
}));
startTestiAuto();

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item=>{
  const q=item.querySelector('.faq-q');
  const a=item.querySelector('.faq-a');
  if(item.classList.contains('active')) a.style.maxHeight=a.scrollHeight+'px';
  q.addEventListener('click',()=>{
    const isActive=item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('active'); i.querySelector('.faq-a').style.maxHeight=null;});
    if(!isActive){ item.classList.add('active'); a.style.maxHeight=a.scrollHeight+'px'; }
  });
});

/* ---------- Forms (front-end only demo) ---------- */
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const btn=e.target.querySelector('button');
  const original=btn.textContent;
  btn.textContent='Demande envoyée ✓';
  setTimeout(()=>{btn.textContent=original; e.target.reset();},2500);
});
document.getElementById('newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  const btn=e.target.querySelector('button');
  btn.textContent='Merci ✓';
  setTimeout(()=>{btn.textContent="S'inscrire"; e.target.reset();},2500);
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value;

  const text = `Bonjour RENÉVA ✨

Je souhaite prendre un rendez-vous.

Nom : ${name}
Téléphone : ${phone}
Email : ${email}
Service : ${service}

Message :
${message}`;

  window.open(
    "https://wa.me/213676606213?text=" + encodeURIComponent(text),
    "_blank"
  );
});