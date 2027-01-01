(() => {
  "use strict";
  const data = window.portfolio;
  const $ = id => document.getElementById(id);
  const app = $("app"), modal = $("lightbox");
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const route = work => "#work/" + encodeURIComponent(work.id);
  const link = work => '<a href="'+route(work)+'">'+esc(work.title)+'</a>';
  const img = (p, lead = false) => '<img src="'+esc(p.src)+'" alt="'+esc(p.alt)+'" '+(lead?'fetchpriority="high"':'loading="lazy"')+' style="object-position:'+esc(p.position || "center")+'">';
  const caption = p => p.caption ? '<figcaption>'+esc(p.caption)+'</figcaption>' : '';
  const facts = rows => '<dl>'+rows.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join("")+'</dl>';
  const info = w => facts([["담당",w.role],...w.specs]);
  const contact = data.email ? '<a class="email" href="mailto:'+esc(data.email)+'">'+esc(data.email)+'</a>' : '';
  const home = () => '<h1 class="sr-only">작품 목록</h1><div class="projects">'+data.works.map(w=>
    '<a class="project" href="'+route(w)+'"><div class="cover">'+img(w.cover,true)+'</div><h2 lang="en">'+esc(w.title)+'</h2></a>').join("")+'</div>';
  const profile = () => '<section class="profile"><h1 lang="en">Statement</h1><div><p>'+esc(data.intro)+'</p><p>'+esc(data.about)+'</p>'+contact+'</div></section>';
  const cv = () => '<section class="profile"><h1 lang="en">CV</h1><div>'+facts(data.resume || [])+
    data.works.map(w=>'<div class="cvrow"><span>'+esc(w.year)+'</span><div>'+link(w)+'<p>'+esc(w.role)+'</p></div></div>').join("")+contact+'</div></section>';
  const figure = (p, lead = false) => p.clip ? '<figure><video controls playsinline preload="none" poster="'+esc(p.src)+'" src="'+esc(p.clip)+'" aria-label="'+esc(p.alt)+'"></video>'+caption(p)+'</figure>' : '<figure><button type="button" class="enlarge" aria-label="'+esc((p.caption || p.alt)+' 확대')+'">'+img(p,lead)+'</button>'+caption(p)+'</figure>';
  function movie(w){
    if(w.video) return '<section class="movie"><h2>전시 영상</h2><video controls playsinline preload="metadata" poster="'+esc(w.poster||w.cover.src)+'" src="'+esc(w.video)+'" aria-label="'+esc(w.title)+' 영상"></video></section>';
    if(w.videoLink) return '<p class="watch"><a href="'+esc(w.videoLink)+'" target="_blank" rel="noopener noreferrer">시연 영상 보기 (YouTube)</a></p>';
    return '';
  }
  function detail(w){
    const next = data.works[(data.works.indexOf(w)+1)%data.works.length];
    const lead = '<div class="pair">'+figure(w.cover,true)+(w.accent?figure(w.accent,true):'')+'</div>';
    const steps = w.process.map(s=>{
      const group = s.photos||[];
      return '<section class="stage"><div class="copy"><h2>'+esc(s.title)+'</h2><p>'+esc(s.text)+'</p></div>'+
        '<div class="pictures'+(group[0]?.small?' small':'')+'">'+group.map(p=>figure(p)).join('')+'</div></section>';
    }).join('');
    return '<article class="work"><div class="editorial"><div class="text"><header><h1 lang="en">'+esc(w.title)+'</h1><p class="date">'+esc(w.date||w.year)+'</p></header>'+
      '<div class="notes"><div><p>'+esc(w.description)+'</p>'+(!w.video ? movie(w) : '')+'</div>'+info(w)+'</div></div>'+lead+'</div>'+
      (w.video?movie(w):'')+steps+
      '<nav class="pager" aria-label="다른 작품"><a href="#works">작품 목록</a>'+(next!==w?link(next):'')+'</nav></article>';
  }
  $("name").textContent = data.name;
  if(data.pdf) $("pdf").setAttribute("aria-label","PDF 다운로드");
  $("pdf").onclick = () => {
    if(data.pdf){
      const a = document.createElement("a");
      a.href = data.pdf; a.download = ""; a.click();
    } else window.print();
  };
  function render() {
    if(modal.open) modal.close();
    const hash = location.hash;
    const work = data.works.find(w => route(w)===hash);
    const section = hash==="#about" ? "about" : hash==="#cv" ? "cv" : "works";
    for(const id of ["works","about","cv"]) $(id).setAttribute("aria-current",section===id?"page":"false");
    document.title = (work?work.title+" · ":section==="about"?"소개 · ":section==="cv"?"이력 · ":"")+data.name+" · 설치 작업 포트폴리오";
    app.innerHTML = work ? detail(work) : section==="about" ? profile() : section==="cv" ? cv() : home();
    app.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  let images = [], current = 0;
  function showPhoto(index) {
    current = (index+images.length)%images.length;
    const photo = images[current];
    const target = modal.querySelector("img");
    target.src = photo.src;
    target.alt = photo.alt;
    modal.querySelector("p").textContent = photo.closest("figure").querySelector("figcaption")?.textContent || photo.alt;
  }
  app.addEventListener("click",e=>{
    const b = e.target.closest(".enlarge");
    if(!b) return;
    images = [...app.querySelectorAll(".enlarge img")];
    showPhoto(images.indexOf(b.querySelector("img")));
    modal.showModal();
  });
  modal.addEventListener("click",e=>{
    if(e.target===modal || e.target.closest(".close")) modal.close();
    else if(e.target.closest(".prev")) showPhoto(current-1);
    else if(e.target.closest(".next")) showPhoto(current+1);
  });
  modal.addEventListener("keydown",e=>{
    if(e.key==="ArrowRight") showPhoto(current+1);
    if(e.key==="ArrowLeft") showPhoto(current-1);
  });
  window.addEventListener("hashchange",render);
  render();

  const printHead = '<div class="paper-name">'+esc(data.name)+'<span>설치 작업 포트폴리오</span></div>';
  const page = content => '<section class="sheet">'+printHead+content+'</section>';
  const printPhoto = p => '<figure>'+img(p,true)+caption(p)+'</figure>';
  $("print").innerHTML = page('<p class="print-intro">'+esc(data.intro)+'</p>'+data.works.slice(0,2).map(w=>'<div class="paper-row">'+printPhoto(w.cover)+'<div><h2>'+esc(w.title)+'</h2><p>'+esc(w.year)+' · '+esc(w.type)+'</p><p>'+esc(w.summary)+'</p></div></div>').join(''))+
    data.works.map(w=>page('<h1>'+esc(w.title)+'</h1><p>'+esc(w.date||w.year)+'</p><p>'+esc(w.description)+'</p><div class="paper-row">'+printPhoto(w.cover)+info(w)+'</div>'+w.process.map(s=>'<div class="paper-step"><h3>'+esc(s.title)+'</h3><p>'+esc(s.text)+'</p><div class="paper-photos">'+(s.photos || []).map(printPhoto).join("")+'</div></div>').join(''))).join('');
})();
