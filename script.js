const header=document.querySelector(".site-header");
const navToggle=document.querySelector(".nav-toggle"),nav=document.querySelector("#nav");
navToggle?.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded",open);
  document.body.classList.toggle("menu-open",open);
});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");navToggle?.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open");
}));

let lastScrollY=window.scrollY;
let ticking=false;
function updateScrollUI(){
  const y=window.scrollY;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const progress=max>0 ? (y/max)*100 : 0;
  document.documentElement.style.setProperty("--scroll-progress",`${progress}%`);
  const progressEl=document.querySelector("#scrollProgress");
  if(progressEl) progressEl.style.width=`${progress}%`;
  header?.classList.toggle("scrolled",y>30);
  if(y>100 && y>lastScrollY+4 && !nav?.classList.contains("open")) header?.classList.add("nav-hidden");
  if(y<lastScrollY-4) header?.classList.remove("nav-hidden");
  if(y<50) header?.classList.remove("nav-hidden");
  lastScrollY=y;
  ticking=false;
}
window.addEventListener("scroll",()=>{
  if(!ticking){requestAnimationFrame(updateScrollUI);ticking=true}
},{passive:true});
updateScrollUI();

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const galleryMain=document.querySelector("#galleryMain");
document.querySelectorAll(".thumb").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".thumb").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
  galleryMain.style.opacity="0";setTimeout(()=>{galleryMain.src=btn.dataset.image;galleryMain.style.opacity="1"},180);
}));

const heroImages=["assets/studio-04.jpg","assets/studio-01.jpg","assets/studio-02.jpg","assets/studio-03.jpg"];
let heroIndex=0;const heroImage=document.querySelector("#heroImage");
setInterval(()=>{heroIndex=(heroIndex+1)%heroImages.length;heroImage.style.opacity="0";setTimeout(()=>{heroImage.src=heroImages[heroIndex];heroImage.style.opacity="1"},250)},5000);

document.querySelector("#bookingForm")?.addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);
 const text=`Hello Pa Nyang Records!

I would like to make a booking.

Name: ${f.get("name")}
Phone: ${f.get("phone")}
Service: ${f.get("service")}
Preferred date: ${f.get("date")||"Not specified"}
Project: ${f.get("project")||"Not specified"}
Project details: ${f.get("message")||"Not provided"}

Thank you.`;
const params=new URLSearchParams({text});
window.open(`https://wa.me/256764592550?${params.toString()}`,"_blank","noopener");
});
document.querySelector("#year").textContent=new Date().getFullYear();

const mobileLinks=[...document.querySelectorAll(".mobile-bottom-nav a[href^='#']")];
const sections=["top","services","studio","contact"].map(id=>document.getElementById(id)).filter(Boolean);
const activeObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      mobileLinks.forEach(link=>link.classList.remove("active"));
      const match=mobileLinks.find(link=>link.getAttribute("href")==="#"+entry.target.id);
      match?.classList.add("active");
    }
  });
},{rootMargin:"-35% 0px -55% 0px",threshold:0});
sections.forEach(section=>activeObserver.observe(section));

document.addEventListener("click",e=>{
  if(nav?.classList.contains("open") && !nav.contains(e.target) && !navToggle.contains(e.target)){
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded","false");
    document.body.classList.remove("menu-open");
  }
});

/* Device viewport resilience: handles mobile browser URL bars and rotation. */
const syncViewportHeight=()=>{const h=(window.visualViewport?.height||window.innerHeight)*0.01;document.documentElement.style.setProperty('--vh',`${h}px`)};
syncViewportHeight();
window.addEventListener('resize',syncViewportHeight,{passive:true});
window.visualViewport?.addEventListener('resize',syncViewportHeight,{passive:true});
window.addEventListener('orientationchange',()=>{nav?.classList.remove('open');navToggle?.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');setTimeout(syncViewportHeight,250)},{passive:true});
