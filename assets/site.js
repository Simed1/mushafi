// Optional translation modules are local, two-letter files only.
const locale = new URLSearchParams(location.search).get('lang');
if (/^[a-z]{2}$/.test(locale) && !['en','ar'].includes(locale)) {
  import('../data/'+locale+'.js').then(({default:copy})=>{
    document.documentElement.lang=locale;
    document.documentElement.dir=copy.dir;
    document.title=copy.name+' | '+copy.official;
    render(copy,true);
  },()=>render(t));
} else render(t);

function render(t,extra=false){
const paths={"book":"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20","mic":"M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M8 22h8","audio":"M2 10v4M6 6v12M10 2v20M14 8v8M18 5v14M22 10v4","phones":"M3 15V11a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2ZM21 13h-4v8h2a2 2 0 0 0 2-2Z","globe":"M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M3 12h18M12 3q-8 9 0 18q8-9 0-18","play":"M7 4v16l13-8Z","pause":"M8 5v14M16 5v14","menu":"M3 6h18M3 12h18M3 18h18","moon":"M21 14a9 9 0 1 1-11-11A9 9 0 0 0 21 14Z","down":"M12 3v13M6 10l6 6 6-6M4 18v3h16v-3","search":"M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6","share":"M5 13v8h14v-8M12 16V3M6 9l6-6 6 6","sun":"M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M6 18l-1 1M19 5l-1 1","star":"M12 1l3 4h4v4l4 3-4 3v4h-4l-3 4-3-4H5v-4l-4-3 4-3V5h4Z"};
const $=s=>document.querySelector(s),root=document.documentElement,l=root.lang,ar=l==='ar',base=location.protocol==='file:'?(ar?'index.html':'en/index.html'):extra?'./?lang='+l:ar?'./':'en/',ids=['tasmee','pages','library','daily','guide','faq'],themes=['forest','parchment','rose'];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
const screenLang=ar?'ar':'en';
const initialTheme=themes.includes(root.dataset.theme)?root.dataset.theme:matchMedia('(prefers-color-scheme:dark)').matches?'forest':'parchment';
const capture=name=>'samsung/'+name+'-'+screenLang;
function image(s,alt,hero=false){
 const phone=s.startsWith('samsung/');
 const [width,height]=phone?[840,1752]:/^tasmee-[1-4]/.test(s)?[1080,1920]:[900,1825];
 const path='assets/screenshots/'+s;
 const source=phone?'':'<source type="image/webp" srcset="'+path+'.webp">';
 return '<picture>'+source+'<img '+(hero?'fetchpriority="high"':'loading="lazy"')+' width="'+width+'" height="'+height+'" src="'+path+(phone?'.webp':'.png')+'" alt="'+alt+'"></picture>';
}
const logo='<img src="assets/logo.png" width="54" height="54" alt="">';
const link=m=>playURL+'&referrer='+encodeURIComponent('utm_source=website&utm_medium='+m);
const store=m=>appIsLive?`<div class="stores">
 <a class="badge ios" href="${appStoreURL}"><img src="assets/app-store-${ar?'ar':'en'}.svg" alt="${t.apple}" width="150" height="50"></a>
 <a class="badge android" href="${link(m)}"><img src="assets/play-${ar?'ar':'en'}.png" alt="${t.play}" width="192" height="74"></a>
</div>`:'<button type="button" class="soon" disabled>'+t.soon+'</button>';
const codes=`<div class="codes">
 <figure><a href="${appStoreURL}"><img src="assets/iphone-qr.png" alt="${t.apple}" width="164" height="164"></a><figcaption>iPhone</figcaption></figure>
 <figure><a href="${link('qr')}"><img src="assets/play.svg" alt="${t.play}" width="164" height="164"></a><figcaption>Android</figcaption></figure>
</div>`;
const palette=themes.map((k,i)=>'<button class="swatch '+k+'" title="'+t.colors[i]+'" aria-label="'+t.colors[i]+'" data-color="'+k+'"></button>').join('');
const heading=(tag,h)=>'<div class="tag">'+icon('star')+tag+'</div><h2>'+h+'</h2>';
const steps=arr=>'<ol>'+arr.slice(1).map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const photo=(id,desc)=>'<button class="shot" aria-label="'+t.zoom+' · '+desc+'">'+image(id,desc)+'</button>';
const colors=['ivory','white','sepia','mint','navy','graphite','charcoal','black'];
const inks=['#faf6ee','#ffffff','#f3e6c8','#e9f1e4','#0e1726','#262626','#161616','#000'];
const tools=start=>{
 const names=['index','search','similar','topics','tafsir','tests','khatma','prayer','adhan','adhkar','tasbih','statistics'];
 return '<section id="'+(start?'daily':'study')+'" class="wrap gallery">'+heading(start?t.nav[3]:t.screen,start?t.daily:t.study)+'<div class="cards">'+t.cards.slice(start,start+6).map(([h,d],j)=>'<article><h3>'+h+'</h3><p>'+d+'</p>'+photo(capture(names[start+j]),h)+'</article>').join('')+'</div></section>';
};
const msg='https://wa.me/?text='+encodeURIComponent(t.msg+'\n'+siteURL+(extra?'?lang='+l:ar?'':'en/'));
const faq=(a,how)=>a.map(([q,d,...rest],i)=>'<details><summary>'+(how?icon(['mic','down','book','search','moon'][i]):'')+q+'</summary>'+(how?'<div class="how">'+steps([q,d,...rest])+photo(i===0?'tasmee-2-'+screenLang:capture(['','surah-download','khatma','search','adhan'][i]),q)+'</div>':'<p>'+(d||t.offline+' '+t.verify)+'</p>')+'</details>').join('');
const words=ar?{
 title:'اقرأ وِردك<br><em>وسمّع من حفظك</em>',
 lead:'يتابع مصحفي تلاوتك كلمةً كلمة، ويُنبّهك إلى مواضع المراجعة. نزّل نموذج التسميع مرة واحدة، ثم سمّع دون إنترنت.',
 free:'مجاني بلا إعلانات', film:'شاهد الجولة', demo:'عرض الشاشات', qr:'رموز التحميل', time:'٣٠ ثانية'
}:{
 title:'Read the Quran.<br><em>Recite by heart.</em>',
 lead:'Mushafi follows your recitation word by word and shows you where to try again. Download the Tasmee model once to practice offline.',
 free:'Free and ad-free', film:'Watch the tour', demo:'App screens', qr:'Show QR codes', time:'30 seconds'
};
const brand='<a class="brand" href="'+base+'#top">'+logo+'<span>'+(ar?'مصحفي':'Mushafi')+'</span></a>';
document.body.innerHTML='<a class="skip" href="'+base+'#main">'+t.skip+'</a>'+
 `
<header id="top"><div class="wrap bar">${brand}<nav>${ids.map((id,i)=>'<a href="'+base+'#'+id+'">'+t.nav[i]+'</a>').join('')}</nav>
<div class="controls"><div class="palette">${palette}</div><a id="lang" lang="${ar?'en':'ar'}" href="${location.protocol==='file:'?(ar?'en/index.html':'index.html?lang=ar'):(ar?'en/':'./?lang=ar')}">${icon('globe')}${ar?'English':'العربية'}</a>${appIsLive?'<a class="install" href="'+base+'#download">'+icon('down')+t.download+'</a>':''}<button id="menu"  aria-expanded="false" aria-label="${t.menu}">${icon('menu')}</button></div></div></header>
<main id="main">
<div class="launch"><a href="${base}#iphone">${icon('star')}${t.launchTitle} ${icon('down')}</a></div>
<div class="wall">
<div class="vista" aria-hidden="true"></div>
<section class="hero wrap">
 <div class="intro">
  <div class="tag">${icon('star')}${t.name}</div>
  <h1>${words.title}</h1><p>${words.lead}</p>
  <div class="actions">${store('hero')}<button id="watch" aria-haspopup="dialog">${icon('play')}<span>${words.film}<small>${words.time}</small></span></button></div>
  <div class="under"><span>${words.free}</span>${appIsLive?'<button id="scan" aria-haspopup="dialog">'+words.qr+'</button>':''}</div>
 </div>
 <div class="stage">
  <div class="arch" aria-hidden="true"></div>
  <button class="phone shot" aria-label="${t.zoom} · ${t.home}">${image(capture(initialTheme),t.home,true)}</button>
 </div>
</section></div>
<dialog class="cinema" aria-label="${t.demo}">
 <button class="dismiss" aria-label="${t.close}">×</button>
 <div class="modes"><button aria-pressed="true">${words.film}</button><button aria-pressed="false">${words.demo}</button></div>
 <video playsinline muted controls preload="none" aria-label="${words.film}" src="assets/tour.mp4"></video>
 <video hidden playsinline muted controls preload="none" aria-label="${words.demo}"><source src="assets/demo.webm"><source src="assets/demo.mp4"></video>
</dialog>
<div class="wrap stats"></div>
<section id="tasmee"><div class="wrap split">
<div class="pitch">${heading(t.nav[0],t.tas)}
<div class="scenes">${t.scenes.map(([name,description],i)=>'<button aria-pressed="'+(!i)+'"><b>0'+(i+1)+'</b><span>'+name+'<small>'+description+'</small></span></button>').join('')}</div>
<aside>${t.offline} ${t.verify}</aside>${store('tasmee')}<a class="shortcut" href="${base}#pages">${icon('book')}${t.jump}</a></div>
<div class="poster" aria-live="polite">${photo('tasmee-1-'+(ar?'ar':'en'),t.scenes[0][0])}</div></div></section>
<section id="pages" class="wrap split reverse">
<div>${heading(t.paper,t.paperHeading)}<p>${t.paperDesc}</p>
<div class="pageColors">${colors.map((c,j)=>'<button data-paper="'+c+'" aria-pressed="'+(j===0)+'"><i style="background:'+inks[j]+'"></i>'+t.paperNames[j]+'</button>').join('')}</div>
<a class="themeLink" href="${base}#themes">${icon('sun')}${t.themes}</a></div>
<div class="display" id="paper">${photo('page-ivory',t.paperNames[0])}</div></section>
<div class="band"><section class="wrap" id="library">${heading(t.nav[2],t.library)}<div class="tabs">${t.tabs.map((x,i)=>'<button data-tab="'+i+'">'+x+'</button>').join('')}</div>
<div class="shelf"><div><div id="filters"></div><div id="results" tabindex="0"></div></div><div id="preview"></div></div><div id="related"></div></section></div>
${tools(0)}${tools(6)}
<div class="band"><section class="wrap center" id="themes">${heading(t.lang,t.themes)}
<div class="samples">${themes.map((k,i)=>'<button data-color="'+k+'">'+image(capture(k),t.home+' · '+t.colors[i])+'<strong>'+t.colors[i]+'</strong></button>').join('')}</div><a class="themeLink" href="${base}#pages">${icon("book")}${t.jump}</a><div id="languages"></div></section></div>
<section class="wrap" id="guide"><div>${heading(t.nav[4],t.guide)}${faq(t.how,true)}</div></section>
<section class="wrap group"><div><h2>${t.teacher}</h2><p>${t.group}</p></div><a class="cta" href="${msg}">${icon('share')}${t.share}</a></section>
<section class="wrap split questions" id="faq"><div><h2>${t.why}</h2>${steps(['',...t.reasons])}</div><div><h2>${t.nav[5]}</h2>${faq(t.faq,false)}</div></section>
<section id="download" class="band center">
 <article id="iphone">${logo}<h2>${t.launchTitle}</h2><p>${t.launchBody}</p></article>
 ${store('footer')}${appIsLive?codes:''}
 ${ar?`<article id="android-update">
  <h2>ما الجديد في مصحفي لأندرويد؟</h2>
  <strong>الإصدار 1.0.4</strong>
  <ul style="width:fit-content;max-width:100%;margin:12px auto 0;text-align:start;padding-inline-start:1.4em">
   <li>إدخال تحسينات على التطبيق.</li>
   <li>إضافة تلاوة الحصري بقصر المنفصل.</li>
  </ul>
 </article>`:''}
</section>
</main>
<footer class="wrap" id="support">${brand}<small>${t.official}</small><a href="privacy.html#${l}">${t.privacy}</a><a href="delete-data.html#${l}">${t.delete}</a><a href="terms.html">${t.terms}</a><a href="mailto:sidimohamedebnou@gmail.com">${t.contact}</a></footer>
<div class="sticky" hidden>${store('sticky')}</div>`;

const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
$('#lang').onclick=e=>{
 save('mushafiLang',ar?'en':'ar');
 if(location.hash) e.currentTarget.hash=location.hash;
};
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('show'));
$('nav').onclick=()=>{if($('nav').classList.contains('show'))$('#menu').click()};
function theme(k){
 root.dataset.theme=k;
 const hero=$('.stage .phone');
 const img=hero.querySelector('img');
 const src='assets/screenshots/'+capture(k)+'.webp';
 if(img.getAttribute('src')!==src)img.src=src;
 img.alt=t.home+' · '+t.colors[themes.indexOf(k)];
 hero.setAttribute('aria-label',t.zoom+' · '+img.alt);
 document.querySelectorAll('[data-color]').forEach(b=>{
 b.setAttribute('aria-pressed',b.dataset.color===k);
 b.onclick=()=>{theme(b.dataset.color);save('mushafiTheme',b.dataset.color)};
 });
 $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim();
}
theme(initialTheme);
const cinema=$('.cinema');
const films=[...cinema.querySelectorAll('video')],modes=[...cinema.querySelectorAll('.modes button')];
function playFilm(n){
 films.forEach((video,i)=>{
  video.hidden=n!==i;
  modes[i].setAttribute('aria-pressed',n===i);
  if(video.hidden)video.pause();
  else video.play().catch(()=>{}); // Native controls remain available if autoplay is blocked.
 });
}
modes.forEach((b,i)=>b.onclick=()=>playFilm(i));
$('#watch').onclick=()=>{cinema.showModal();playFilm(0)};
$('.dismiss').onclick=()=>cinema.close();
cinema.onclose=()=>films.forEach(v=>{v.pause();if(v.readyState)v.currentTime=0});
cinema.onclick=e=>{if(e.target===cinema)cinema.close()};
if($('#scan')){
 const code=document.createElement('dialog');
 code.className='code';
 code.setAttribute('aria-label',t.scan);
 code.innerHTML=`<button aria-label="${t.close}">×</button><strong>${t.scan}</strong>${codes}${store('qr')}`;
 document.body.append(code);
 $('#scan').onclick=()=>code.showModal();
 code.onclick=e=>{if(e.target===code||e.target.closest('button'))code.close()};
}
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.animate([{opacity:.45,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.2,.7,.2,1)'});
  reveal.unobserve(target)
 }));
 document.querySelectorAll('section:not(.hero) h2,.cards article,.samples,.display').forEach(el=>reveal.observe(el));
}
function sticky(){
 const show=$('.actions').getBoundingClientRect().bottom<0 && $('#download').getBoundingClientRect().top>innerHeight;
 const bar=$('.sticky');
 if(bar.hidden===show) bar.hidden=!show;
}
addEventListener('scroll',sticky,{passive:true});
addEventListener('resize',sticky);sticky();
// File previews cannot fetch JSON in Chrome. Use the matching bundled copy offline.
function loadCatalog(){
 if(location.protocol!=='file:')return fetch('data/catalog.json').then(r=>r.json());
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='data/catalog.js';
  script.onload=()=>resolve(window.mushafiCatalog);
  script.onerror=reject;
  document.head.append(script);
 });
}
const catalog=loadCatalog();
catalog.then(({recordings,books,languages,translations})=>{
const keys=['hafs','warsh','qaloon','shubah'];
$('.stats').innerHTML=[recordings.length,recordings.filter(a=>a[2]==114).length,keys.length,languages.length].map((n,i)=>'<div>'+icon(['audio','phones','book','globe'][i])+'<strong>'+n+'</strong><span>'+t.stats[i]+'</span></div>').join('');
$('#languages').innerHTML=languages.map(x=>'<bdi>'+x.replace('_',' ')+'</bdi>').join('');
const buttons=[...document.querySelectorAll('[data-tab]')],f=$('#filters'),out=$('#results');
function tab(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#preview').innerHTML=photo(capture(['audio-library','library','translations','editions'][i]),i===1?t.tabs[1]:t.pics[i])
;
 $('#related').innerHTML=(i===0||i===1?'<div class="related"><strong>'+(i?t.type:t.listen)+'</strong><p>'+(i?t.typeDesc:t.player)+'</p>'+photo(capture(i?'settings':'recitations'),i?t.type:t.listen)+'</div>':'');
 f.innerHTML='';out.className='list list'+i;
 if(i>1){
 f.innerHTML=i===2?'<p>'+t.trans+'</p><bdi>English</bdi>':'';
 out.innerHTML=(i===2?translations:[...t.editions,t.editions[5],t.editions[5]]).map((n,j)=>'<div>'+icon('book')+'<bdi>'+n+'</bdi><small>'+(i===3?t.riwayat[Math.max(0,j-4)]:'')+'</small></div>').join('');
 return;
 }
 const label=i?t.searchBook:t.search;
 f.innerHTML='<label>'+icon('search')+'<input type="search" aria-label="'+label+'" placeholder="'+label+'"></label>'+(i?'':'<div class="filters">'+[t.all,...t.riwayat].map(x=>'<button>'+x+'</button>').join('')+'</div>');
 let sel=0,limit=5;
 const normalize=x=>x.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ً-ٟـ ]/g,'');
 function show(){
 f.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',sel===j);b.onclick=()=>{sel=j;limit=5;show()}});
 const items=(i?books:recordings).filter(a=>(!sel||a[0]===keys[sel-1])&&normalize(a.join(' ')).includes(normalize($('input').value)));
 out.innerHTML=items.slice(0,i?items.length:limit).map(a=>i?'<div dir="auto">'+a[ar?0:1]+'</div>':'<div>'+icon('audio')+'<bdi>'+a[1]+'</bdi><small>'+t.riwayat[keys.indexOf(a[0])]+' · '+(a[2]===114?t.complete:a[2]+' '+t.surahs)+'</small></div>').join('')||t.empty;
 if(!i&&items.length>limit){out.insertAdjacentHTML('beforeend','<button>'+t.more+' ('+items.length+')</button>');out.querySelector('button').onclick=()=>{limit+=12;show();out.querySelector('button')?.focus({preventScroll:true})}}
 }
 $('input').oninput=()=>{limit=5;show()};show();
}
buttons.forEach((b,i)=>b.onclick=()=>tab(i));tab(0)
}).catch(()=>{
 const retry=document.createElement('button');
 retry.textContent=ar?'تعذّر تحميل المكتبة. أعد المحاولة':'Retry loading the library';
 retry.onclick=()=>location.reload();
 $('#filters').append(retry);
});
if(location.hash)catalog.finally(()=>requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))).catch(()=>{});

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('show')){$('#menu').click();$('#menu').focus()}});

document.querySelectorAll('#guide details').forEach(item=>{
 item.ontoggle=()=>{if(item.open)document.querySelectorAll('#guide details').forEach(other=>{if(other!==item)other.open=false})};
});
document.querySelectorAll('[data-paper]').forEach((btn,j)=>btn.onclick=()=>{
 document.querySelectorAll('[data-paper]').forEach(el=>el.setAttribute('aria-pressed',el===btn));
 $('#paper').innerHTML=photo('page-'+btn.dataset.paper,t.paperNames[j]);
});
const scenes=[...document.querySelectorAll('.scenes button')];
scenes.forEach((btn,i)=>btn.onclick=()=>{
 scenes.forEach(other=>other.setAttribute('aria-pressed',btn===other));
 $('.poster').innerHTML=photo(i===3?capture('controls'):'tasmee-'+(i+1)+'-'+screenLang,t.scenes[i][0]);
});
// A scrollable shelf keeps all features in the document for search and keyboard users.
for(const shelf of document.querySelectorAll('.cards')){
 const cards=[...shelf.children],nav=document.createElement('div');
 nav.className='browse';
 nav.innerHTML='<button aria-label="'+(ar?'السابق':'Previous')+'">‹</button><output></output><button aria-label="'+(ar?'التالي':'Next')+'">›</button>';
 shelf.before(nav);
 const [prev,count,next]=nav.children;
 if(root.dir==='rtl'){prev.textContent='›';next.textContent='‹'}
 nav.dir='ltr';
 if(root.dir==='rtl')nav.style.flexDirection='row-reverse';
 function sync(){
  const side=root.dir==='rtl'?'right':'left';
  const start=shelf.getBoundingClientRect()[side];
  const pos=cards.findIndex(card=>Math.abs(card.getBoundingClientRect()[side]-start)<card.offsetWidth/2);
  if(pos<0)return;
  const visible=Math.round(shelf.clientWidth/cards[0].offsetWidth);
  count.textContent=(pos+1)+(visible>1?'–'+Math.min(pos+visible,cards.length):'')+' / '+cards.length;
  prev.disabled=pos===0;
  next.disabled=pos+visible>=cards.length;
 }
 for(const [button,delta] of [[prev,-1],[next,1]]){
  button.onclick=()=>shelf.scrollBy({left:delta*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 shelf.addEventListener('scroll',sync,{passive:true});
 new ResizeObserver(sync).observe(shelf);
 sync();
}
const lightbox=document.createElement('dialog');
lightbox.setAttribute('aria-label',t.zoom);
lightbox.innerHTML='<button aria-label="'+t.close+'">×</button><div></div>';
document.body.append(lightbox);
document.addEventListener('click',e=>{
 const btn=e.target.closest('.shot');
 if(!btn)return;
 lightbox.querySelector('div').replaceChildren(btn.querySelector('picture').cloneNode(true));
 lightbox.showModal();
});
lightbox.onclick=()=>lightbox.close();
}
