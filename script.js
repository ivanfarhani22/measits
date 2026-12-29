(function(){
  const $=s=>document.querySelector(s);

  // Sidebar
  const sb=$('#sidebar'),ov=$('#overlay');
  const toggle=o=>{sb.classList.toggle('open',o);ov.classList.toggle('show',o)};
  $('#menuOpen').onclick=()=>toggle(true);
  $('#menuClose').onclick=()=>toggle(false);
  ov.onclick=()=>toggle(false);
  sb.querySelectorAll('a').forEach(a=>a.onclick=()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);search(false)}});

  // Search bar
  const sf=$('#searchForm'),sBtn=$('#searchToggle'),sIn=$('#searchInput');
  function search(o){
    sf.classList.toggle('open',o);
    sBtn.innerHTML=o?'&times;':'<i class="fas fa-search"></i>';
    sBtn.setAttribute('aria-expanded',o);
    sIn.tabIndex=o?0:-1;
    if(o)setTimeout(()=>sIn.focus(),300);else sIn.value='';
  }
  sBtn.onclick=()=>search(!sf.classList.contains('open'));

  // Header on scroll
  const hd=$('.header');
  addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>80),{passive:true});

  // Hero slider
  const slides=[...document.querySelectorAll('.slide')],bars=$('#bars'),cur=$('#cur');
  $('#tot').textContent=String(slides.length).padStart(2,'0');
  slides.forEach(()=>bars.appendChild(document.createElement('i')));
  let idx=0,timer;
  function go(n){
    idx=(n+slides.length)%slides.length;
    slides.forEach((s,i)=>s.classList.toggle('active',i===idx));
    [...bars.children].forEach((b,i)=>{b.classList.remove('on');if(i===idx){void b.offsetWidth;b.classList.add('on')}});
    cur.textContent=String(idx+1).padStart(2,'0');
    clearTimeout(timer);timer=setTimeout(()=>go(idx+1),6000);
  }
  $('#next').onclick=()=>go(idx+1);
  $('#prev').onclick=()=>go(idx-1);
  go(0);

  // Reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Count-up stats
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now();
    (function tick(t){const p=Math.min((t-t0)/1500,1);el.textContent=Math.round(end*p)+suf+(end===161?' ':'');if(p<1)requestAnimationFrame(tick)})(t0);
    co.unobserve(el);
  }),{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));

  // News carousel
  const car=$('#carousel'),step=()=>car.querySelector('.card').offsetWidth+24;
  $('#cNext').onclick=()=>car.scrollBy({left:step(),behavior:'smooth'});
  $('#cPrev').onclick=()=>car.scrollBy({left:-step(),behavior:'smooth'});
})();