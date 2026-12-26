/* Shared behaviour for every page. */
const SITE_GST_NUMBER = ''; // Enter the GST number here once to show it in every page footer.

document.addEventListener('DOMContentLoaded',()=>{
  // Mobile menu
  const t=document.querySelector('.nav-toggle'),l=document.querySelector('.nav-links');
  if(t&&l){
    t.addEventListener('click',()=>{const o=l.classList.toggle('open');t.setAttribute('aria-expanded',o)});
    l.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))l.classList.remove('open')});
  }
  // Destinations dropdown: opens on hover (desktop, via CSS) and on tap or click
  document.querySelectorAll('.has-dd').forEach(li=>{
    const b=li.querySelector('.dd-toggle'),close=()=>{li.classList.remove('open');b.setAttribute('aria-expanded','false')};
    b.addEventListener('click',e=>{e.stopPropagation();const o=li.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    document.addEventListener('click',e=>{if(!li.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  });
  // Itinerary cards: the WhatsApp message names the itinerary shown on the card
  document.querySelectorAll('.icard .wa').forEach(a=>{const h=a.closest('.icard').querySelector('h3');if(h)a.href='https://wa.me/918700203218?text='+encodeURIComponent('Hello Highland Destinations, I would like to know more about '+h.textContent.trim())});
  // Footer year
  document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
  // Shared GST number: edit SITE_GST_NUMBER once above to update every footer.
  const gstNumber=SITE_GST_NUMBER.trim();
  if(gstNumber){
    document.querySelectorAll('.site-footer').forEach(footer=>{
      if(footer.querySelector('[data-site-gst-number]'))return;
      const contact=[...footer.querySelectorAll('.footer-grid > div')].find(section=>section.querySelector('h3')?.textContent.trim().toLowerCase()==='contact');
      const list=contact?.querySelector('ul');
      if(list){
        const item=document.createElement('li');
        item.dataset.siteGstNumber='';
        item.textContent=`GST Number: ${gstNumber}`;
        list.append(item);
        return;
      }
      const item=document.createElement('p');
      item.className='site-gst-number';
      item.dataset.siteGstNumber='';
      item.textContent=`GST Number: ${gstNumber}`;
      const footerBase=footer.querySelector('.footer-base');
      if(footerBase)footerBase.before(item);else (footer.querySelector('.wrap')||footer).append(item);
    });
  }
  // Formspree submission without leaving the page
  document.querySelectorAll('form[data-ajax]').forEach(f=>f.addEventListener('submit',async e=>{
    e.preventDefault();const n=f.querySelector('.form-note');n.className='form-note full';n.textContent='Sending…';
    try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
      if(r.ok){f.reset();n.classList.add('ok');n.textContent='Thank you. We have received your details and will reply shortly.'}
      else throw 0}catch{n.classList.add('err');n.textContent='Something went wrong. Please try again or message us on WhatsApp.'}}));
});

/* Reveal-on-scroll. Scrolling itself is native, so touchpads and mouse wheels behave normally. */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const items=document.querySelectorAll('main h2,main .sub,.pcard,.icard,.enquire-box,.boxf,.cta .wrap');
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  items.forEach(el=>{el.classList.add('reveal');io.observe(el)});
})();
