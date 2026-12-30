// Install guide, offline use and update button. Written by the publish-app-github skill; settings are in pwa.json.
{
const PV='1.3';
const K={"names": {"ar": "جدول التطور", "en": "Dev Table"}, "color": "#ffcd2e", "slug": "dev-table", "lang": "en"};
const ic=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
const lone=matchMedia('(display-mode: standalone)').matches||navigator.standalone, ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const mem=(s,k,v)=>{try{return v===undefined?s().getItem(K.slug+'-pwa-'+k):s().setItem(K.slug+'-pwa-'+k,v)}catch{return null}}, LS=()=>localStorage, SS=()=>sessionStorage;
const langs=Object.keys(K.names);let lang=mem(LS,'lang')||K.lang,os=ios?'i':'a',ask=null,done=false;if(!langs.includes(lang))lang=langs[0];
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
const G={re:'M20,11a8,8 0 1 0 -2,6M20,5v6h-6',share:'M12,15V3M8,7l4,-4 4,4M7,10H5v11h14V10h-2',plus:'M5,4h14v16H5zM12,8v8M8,12h8',dots:'M12,5v.01M12,12v.01M12,19v.01',ok:'M5,13l5,5L20,7',ph:'M7,3h10v18H7zM11,18h2'};
const T={
ar:n=>({l:'العربية',h:`ضع ${n} على هاتفك`,p:'خطوات بسيطة، ثم يفتح كأي تطبيق، وبدون إنترنت أيضًا.',ios:'آيفون',and:'أندرويد',
 i:[['share','اضغط زر المشاركة','في شريط Safari. إن لم تجده، فاضغط النقاط الثلاث أولًا.'],['plus','اختر «إضافة إلى الشاشة الرئيسية»','مرّر القائمة إلى الأسفل إن لم تظهر.'],['ok','اضغط «إضافة»',`ستظهر أيقونة ${n} بين تطبيقاتك.`],['app','افتح الأيقونة الجديدة','افتحها أول مرة مع الإنترنت، ثم أدخل بياناتك فيها.']],
 a:[['dots','اضغط النقاط الثلاث','في أعلى Chrome. في متصفح سامسونج: الخطوط الثلاثة في الأسفل.'],['plus','اختر «إضافة إلى الشاشة الرئيسية»','قد يكون اسمها «تثبيت التطبيق».'],['ok','اضغط «تثبيت» أو «إضافة»',`ستظهر أيقونة ${n} بين تطبيقاتك.`],['app','افتح الأيقونة الجديدة','افتحها أول مرة مع الإنترنت.']],
 n:'فتحت الرابط من واتساب أو إنستغرام؟ افتحه أولًا في Safari على آيفون أو Chrome على أندرويد.',b:'تثبيت الآن',c:'المتابعة بدون تثبيت',d:'تم التثبيت! افتح الأيقونة الجديدة من شاشة هاتفك.',again:'كيف أثبّت التطبيق؟',
 u:'تحديث',w:'نبحث عن تحديث…',g:'ننزّل النسخة الجديدة',z:'لديك أحدث نسخة',o:'لا يوجد إنترنت. حاول لاحقًا.',v:'النسخة '}),
en:n=>({l:'English',h:`Put ${n} on your phone`,p:'A few quick steps. Then it opens like any app, also without internet.',ios:'iPhone',and:'Android',
 i:[['share','Tap the Share button','In the Safari bar. If you don’t see it, tap the three dots first.'],['plus','Choose “Add to Home Screen”','Scroll down the list if it isn’t showing.'],['ok','Tap “Add”',`The ${n} icon appears with your apps.`],['app','Open the new icon','Use internet the first time, then enter your details there.']],
 a:[['dots','Tap the three dots','At the top of Chrome. In Samsung Internet: the three lines at the bottom.'],['plus','Choose “Add to Home screen”','It may be called “Install app”.'],['ok','Tap “Install” or “Add”',`The ${n} icon appears with your apps.`],['app','Open the new icon','Use internet the first time.']],
 n:'Opened this from WhatsApp or Instagram? Open it in Safari on iPhone or Chrome on Android first.',b:'Install now',c:'Continue without installing',d:'Installed! Open the new icon on your phone.',again:'How do I install the app?',
 u:'Update',w:'Checking…',g:'Downloading',z:'You have the latest version',o:'No internet. Try again later.',v:'Version '})};
const t=()=>T[lang](K.names[lang]), dir=()=>lang==='ar'?'rtl':'ltr';
const css=document.createElement('style');css.textContent=`#pwa-land,#pwa-msg,.pwa-b{font-family:inherit;box-sizing:border-box}#pwa-land *{box-sizing:border-box;font-family:inherit}#pwa-land{position:fixed;inset:0;z-index:99998;overflow:auto;background:${K.color};color:#231a20;font-size:18px;line-height:1.4}#pwa-land button{border:0;background:none;color:inherit;font-size:18px;cursor:pointer}#pwa-land .in{max-width:520px;margin:auto;padding:14px 16px 32px;display:grid;gap:14px}#pwa-land .seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;background:#ffffff80;border-radius:20px;padding:5px}#pwa-land .seg button{min-height:46px;border-radius:16px;font-weight:700}#pwa-land .seg [aria-pressed=true]{background:#fff;box-shadow:0 2px 0 #0000001f}#pwa-land .hd{display:grid;justify-items:center;text-align:center;gap:6px;background:#ffffffd9;border-radius:26px;padding:16px}#pwa-land .hd img{border-radius:24px}#pwa-land h1{margin:0;font-size:27px;line-height:1.25}#pwa-land p{margin:0}#pwa-land ol{list-style:none;margin:0;padding:0;display:grid;gap:10px;counter-reset:n}#pwa-land li{counter-increment:n;display:grid;grid-template-columns:36px minmax(0,1fr) 52px;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:12px 14px}#pwa-land li::before{content:counter(n);width:36px;height:36px;border-radius:50%;background:#231a20;color:#fff;font-weight:800;display:grid;place-items:center}#pwa-land li b{display:block;font-size:19px;line-height:1.25}#pwa-land li span{font-size:16px;color:#57484f}#pwa-land li i{width:52px;height:52px;border-radius:14px;background:#f3eee6;display:grid;place-items:center}#pwa-land .note{background:#fff0b8;border-radius:18px;padding:12px 14px;font-size:16px}#pwa-land .big{min-height:62px;border-radius:22px;background:#231a20;color:#fff;font-weight:800;font-size:21px}#pwa-land .cont{min-height:52px;font-weight:700;background:#ffffffd9;border-radius:18px;text-decoration:underline;text-underline-offset:4px}
.pwa-b{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:4px 14px;border:0;border-radius:22px;background:#fffdf8;color:#231a20;font-weight:700;font-size:16px;box-shadow:0 2px 8px #0003;cursor:pointer}.pwa-b svg{width:22px;height:22px}#pwa-dock{position:fixed;left:10px;bottom:max(10px,env(safe-area-inset-bottom));z-index:99990;display:flex;flex-wrap:wrap;gap:8px}#pwa-msg{position:fixed;inset-inline:14px;top:max(16px,env(safe-area-inset-top));z-index:99999;max-width:480px;margin:auto;background:#fffdf8;color:#231a20;border:2px solid #0002;border-radius:20px;padding:14px 18px;font-weight:700;font-size:18px;text-align:center;box-shadow:0 8px 24px #0003}#pwa-msg i{display:block;height:12px;border-radius:6px;background:#0002;overflow:hidden;margin-top:8px}#pwa-msg i i{margin:0;width:0;background:#0f8a50;transition:width .2s}`;document.head.append(css);
// update: fetch the newest copy now, show the percentage, reopen with it
async function update(){if(document.getElementById('pwa-msg'))return;const x=t(),m=document.createElement('div');m.id='pwa-msg';m.dir=dir();m.setAttribute('role','status');m.textContent=x.w;document.body.append(m);const end=s=>{m.textContent=s;setTimeout(()=>m.remove(),3500)};
 try{const g=await navigator.serviceWorker.getRegistration();if(!g)return location.reload();await g.update();const w=g.installing||g.waiting;
  if(w){m.innerHTML=`${x.g} <b dir="ltr">0%</b><i><i></i></i>`;navigator.serviceWorker.addEventListener('message',e=>{const p=e.data?.pwa;if(p>=0){m.querySelector('b').textContent=p+'%';m.querySelector('i i').style.width=p+'%'}});
   await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no();w.addEventListener('statechange',f);f()});return location.reload()}
  if(!(await caches.has(K.slug+'@'+PV)))return location.reload();end(x.z+' ('+PV+')')}catch{end(x.o)}}
const outside=on=>{for(const e of document.body.children)if(e.id!=='pwa-land'&&e.id!=='pwa-msg')e.inert=on};
function land(){let l=document.getElementById('pwa-land');if(!l){l=document.createElement('div');l.id='pwa-land';document.body.append(l);outside(true);
  l.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const {l:to,o,x}=b.dataset;
   if(to){lang=to;mem(LS,'lang',to);dispatchEvent(new CustomEvent('pwa-lang',{detail:to}));place(true);land();outside(true)}if(o){os=o;land()}
   if(x==='go'&&ask){const a=ask;ask=null;a.prompt();await a.userChoice;land()}
   if(x==='skip'){mem(SS,'skip','1');outside(false);l.remove()}}}
 const x=t();l.lang=lang;l.dir=dir();l.innerHTML=`<div class="in">${langs.length>1?`<div class="seg">${langs.map(k=>`<button data-l="${k}" lang="${k}" aria-pressed="${lang===k}">${T[k]('').l}</button>`).join('')}</div>`:''}
 <div class="hd"><img src="icon-192.png" alt="" width="96" height="96"><h1>${x.h}</h1><p>${x.p}</p></div>${done?`<p class="note"><b>${x.d}</b></p>`:''}
 <div class="seg">${[['i',x.ios],['a',x.and]].map(([k,n])=>`<button data-o="${k}" aria-pressed="${os===k}">${n}</button>`).join('')}</div>
 ${ask&&os==='a'?`<button class="big" data-x="go">${x.b}</button>`:''}<ol>${x[os].map(([g,b,s])=>`<li><div><b>${b}</b><span>${s}</span></div><i>${g==='app'?'<img src="icon-192.png" alt="" width="44" height="44" style="border-radius:11px">':ic(G[g])}</i></li>`).join('')}</ol><p class="note">${x.n}</p><button class="cont" data-x="skip">${x.c}</button></div>`}
// the buttons go into the app's own [data-pwa] places, or into the bottom corner
function place(again){const x=t();for(const [k,g,s,f] of [['update','re',x.u,update],['install','ph',x.again,()=>{land();document.getElementById('pwa-land').scrollTop=0}]]){if(k==='install'&&lone)continue;
  let w=document.querySelector(`[data-pwa=${k}]`),b=document.getElementById('pwa-'+k);if(b&&(again||(w&&b.parentNode!==w))){b.remove();b=null}if(b)continue;
  if(!w){w=document.getElementById('pwa-dock');if(!w){w=document.createElement('div');w.id='pwa-dock';document.body.append(w)}}
  b=document.createElement('button');b.id='pwa-'+k;b.className='pwa-b';b.type='button';b.dir=dir();b.innerHTML=ic(G[g])+s;if(k==='update')b.title=x.v+PV;b.onclick=f;w.append(b)}}
addEventListener('appinstalled',()=>{done=true;if(document.getElementById('pwa-land'))land()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(document.getElementById('pwa-land'))land()});
new MutationObserver(()=>place()).observe(document.body,{childList:true,subtree:true});place();
if(!lone&&!mem(SS,'skip'))land();
}
