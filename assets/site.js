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
const $=s=>document.querySelector(s),root=document.documentElement,l=root.lang,ar=l==='ar',base=extra?'./?lang='+l:ar?'./':'en/',ids=['tasmee','library','daily','guide','faq'],themes=['forest','parchment','rose'];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
const image=(s,alt,hero=false)=>'<picture><source type="image/webp" srcset="assets/screenshots/'+s+'.webp"><img '+(hero?'fetchpriority="high"':'loading="lazy"')+' width="900" height="1825" src="assets/screenshots/'+s+'.png" alt="'+alt+'"></picture>';
const logo='<img src="assets/logo.png" width="54" height="54" alt="">';
const link=m=>playURL+'&referrer='+encodeURIComponent('utm_source=website&utm_medium='+m);
const store=m=>appIsLive?'<a class="badge" href="'+link(m)+'"><img width="192" height="74" src="assets/play-'+(ar?'ar':'en')+'.png" alt="'+t.play+'"></a>':'<span class="soon">'+t.soon+'</span>';
const palette=themes.map((k,i)=>'<button class="swatch '+k+'" title="'+t.colors[i]+'" aria-label="'+t.colors[i]+'" data-color="'+k+'"></button>').join('');
const heading=(tag,h)=>'<div class="tag">'+icon('star')+tag+'</div><h2>'+h+'</h2>';
const steps=arr=>'<ol>'+arr.slice(1).map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const tools=i=>'<section id="'+(i?'daily':'study')+'" class="wrap split '+(i?'reverse':'')+'"><div>'+heading(t.nav[i?2:0],i?t.daily:t.study)+t.tools.slice(i,i+3).map(([h,d])=>'<article><h3>'+h+'</h3><p>'+d+'</p></article>').join('')+'</div><div class="display">'+image(i?'tasbih-ar':'tests-ar',t.pics[i?5:4])+'</div></section>';
const msg='https://wa.me/?text='+encodeURIComponent(t.msg+'\n'+siteURL+(extra?'?lang='+l:ar?'':'en/'));
const faq=(a,how)=>a.map(([q,d,...rest],i)=>'<details><summary>'+(how?icon(['mic','down','book','search','moon'][i]):'')+q+'</summary>'+(how?steps([q,d,...rest]):'<p>'+(d||t.offline+' '+t.verify)+'</p>')+'</details>').join('');
const brand='<a class="brand" href="'+base+'#top">'+logo+'<span>'+t.name+'</span></a>';
document.body.innerHTML='<a class="skip" href="'+base+'#main">'+t.skip+'</a>'+
 `
<header id="top"><div class="wrap bar">${brand}<nav>${ids.map((id,i)=>'<a href="'+base+'#'+id+'">'+t.nav[i]+'</a>').join('')}</nav>
<div class="controls"><div class="palette">${palette}</div><a id="lang" lang="${ar?'en':'ar'}" href="${ar?'en/':'./?lang=ar'}">${icon('globe')}${ar?'English':'العربية'}</a><button id="menu" aria-expanded="false" aria-label="${t.menu}">${icon('menu')}</button></div></div></header>
<main id="main">
<div class="wall"><section class="hero wrap"><div class="intro">
<div class="tag">${icon('star')}${t.official}</div>
<h1>${extra?t.name:t.name.replace(ar?' : ':' Quran','<br><em>'+(ar?'':'Quran'))+'</em>'}</h1>
<h2>${t.headline}</h2><p>${t.lead}</p>
<div class="actions">${store('hero')}<button id="watch">${icon('play')}${t.watch}</button></div>
</div><div class="stage"><div class="seal"></div><div class="phone">${image('reader-ar',t.reader,true)}<video playsinline muted loop poster="assets/screenshots/reader-ar.webp" preload="none" aria-label="${t.demo}"><source src="assets/demo.webm"><source src="assets/demo.mp4"></video></div></div>
</section></div>
<div class="wrap stats"></div>
<section class="wrap split" id="tasmee"><div>${heading(t.nav[0],t.tas)}<p>${t.intro}</p>${steps(t.how[0])}<aside>${t.offline} ${t.verify}</aside>${store('tasmee')}</div>
<div class="display">${image("reader-ar",t.reader)}<span class="wave">${icon('mic')}${Array.from({length:27},(_,i)=>'<i style="height:'+ (5+Math.abs(Math.sin(i*.52)*Math.cos(i*.15))*38)+'px"></i>').join('')}</span></div></section>
<div class="band"><section class="wrap" id="library">${heading(t.nav[1],t.library)}<div class="tabs">${t.tabs.map((x,i)=>'<button data-tab="'+i+'">'+x+'</button>').join('')}</div>
<div class="shelf"><div><div id="filters"></div><div id="results" tabindex="0"></div></div><div id="preview"></div></div></section></div>
${tools(0)}${tools(3)}
<div class="band"><section class="wrap center" id="themes">${heading(t.lang,t.themes)}
<div class="samples">${themes.map((k,i)=>'<button data-color="'+k+'">'+image(k+'-ar',t.pics[0])+'<strong>'+t.colors[i]+'</strong></button>').join('')}</div><div id="languages"></div></section></div>
<section class="wrap split" id="guide"><div>${heading(t.nav[3],t.guide)}${faq(t.how,true)}</div><div class="display">${image('surah-download-ar',t.how[1][0])}</div></section>
<section class="wrap group"><div><h2>${t.teacher}</h2><p>${t.group}</p></div><a class="cta" href="${msg}">${icon('share')}${t.share}</a></section>
<section class="wrap split questions" id="faq"><div><h2>${t.why}</h2>${steps(['',...t.reasons])}</div><div><h2>${t.nav[4]}</h2>${faq(t.faq,false)}</div></section>
<section id="download" class="band center">${logo}<h2>${t.end}</h2>${store('footer')}${appIsLive?'<figure><img src="assets/play.svg" width="160" height="160" alt="'+t.scan+'"><figcaption>'+t.scan+'</figcaption></figure>':''}</section>
</main>
<footer class="wrap" id="support">${brand}<small>${t.official}</small><a href="privacy.html#${l}">${t.privacy}</a><a href="delete-data.html#${l}">${t.delete}</a><a href="terms.html">${t.terms}</a><a href="mailto:sidimohamedebnou@gmail.com">${t.contact}</a></footer>
<div class="sticky" hidden>${store('sticky')}</div>`;

const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
$('#lang').onclick=()=>save('mushafiLang',ar?'en':'ar');
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('show'));
$('nav').onclick=()=>{if($('nav').classList.contains('show'))$('#menu').click()};
function theme(k){
 root.dataset.theme=k;
 document.querySelectorAll('[data-color]').forEach(b=>{
 b.setAttribute('aria-pressed',b.dataset.color===k);
 b.onclick=()=>{theme(b.dataset.color);save('mushafiTheme',b.dataset.color)};
 });
 $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim();
}
theme(themes.includes(root.dataset.theme)?root.dataset.theme:matchMedia('(prefers-color-scheme:dark)').matches?'forest':'parchment');
const v=$('video'),watch=$('#watch');
watch.onclick=async()=>{
 if(v.paused){await v.play();v.style.opacity=1;watch.innerHTML=icon('pause')+t.pause;
 if(innerWidth<=760)document.querySelector(".actions").scrollIntoView({block:'start'})}
 else {v.pause();watch.innerHTML=icon('play')+t.watch}
};
v.onclick=()=>watch.click();
function sticky(){$('.sticky').hidden=$('.hero').getBoundingClientRect().bottom>0||$('#download').getBoundingClientRect().top<innerHeight}
addEventListener('scroll',sticky,{passive:true});sticky();
fetch('data/catalog.json').then(r=>r.json()).then(({recordings,books,languages,translations})=>{
const keys=['hafs','warsh','qaloon','shubah'];
$('.stats').innerHTML=[recordings.length,recordings.filter(a=>a[2]==114).length,keys.length,languages.length].map((n,i)=>'<div>'+icon(['audio','phones','book','globe'][i])+'<strong>'+n+'</strong><span>'+t.stats[i]+'</span></div>').join('');
$('#languages').innerHTML=languages.map(x=>'<bdi>'+x.replace('_',' ')+'</bdi>').join('');
const buttons=[...document.querySelectorAll('[data-tab]')],f=$('#filters'),out=$('#results');
function tab(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#preview').innerHTML=image([ar?'audio-library-ar':'audio-library-en','library-ar','translations-ar','editions-ar'][i],t.pics[i]);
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
 out.innerHTML=items.slice(0,i?10:limit).map(a=>i?'<div dir="auto">'+a[ar?0:1]+'</div>':'<div>'+icon('audio')+'<bdi>'+a[1]+'</bdi><small>'+t.riwayat[keys.indexOf(a[0])]+' · '+(a[2]===114?t.complete:a[2]+' '+t.surahs)+'</small></div>').join('')||t.empty;
 if(!i&&items.length>limit){out.insertAdjacentHTML('beforeend','<button>'+t.more+' ('+items.length+')</button>');out.querySelector('button').onclick=()=>{limit+=12;show();out.querySelector('button')?.focus({preventScroll:true})}}
 }
 $('input').oninput=()=>{limit=5;show()};show();
}
buttons.forEach((b,i)=>b.onclick=()=>tab(i));tab(0)
});


document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('show')){$('#menu').click();$('#menu').focus()}});
document.querySelectorAll('#guide details').forEach((item,i)=>{
 item.ontoggle=()=>{
 if(!item.open)return;
 document.querySelectorAll('#guide details').forEach(other=>{if(other!==item)other.open=false});
 const pics=['reader-ar','surah-download-ar',null,'similar-ar',null];
 $('#guide .display').innerHTML=pics[i]?image(pics[i],i===0?t.reader:i===3?t.tools[1][0]:t.how[i][0]):'<div class="diagram">'+(i===2?['book','book','star']:['globe','moon','audio']).map((key,j)=>'<div>'+icon(key)+'<span>'+t.how[i][j+1]+'</span></div>').join('')+'</div>';
 };
});
}
