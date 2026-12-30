(()=>{
const $=s=>document.querySelector(s);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const addTab=(id,ar,fr,html)=>{
 $('nav').insertAdjacentHTML('beforeend',`<button data-t="${id}" aria-selected="false" data-fr="${fr}">${ar}</button>`);
 $('main').insertAdjacentHTML('beforeend',`<section id="${id}" hidden>${html}</section>`);
};

// ---- بطاقات المراجعة ----
const cards=[
['تأسيس القوات المسلحة الملكية','14 ماي 1956','Création des FAR','14 mai 1956'],
['المسيرة الخضراء','6 نونبر 1975','La Marche Verte','6 novembre 1975'],
['معركة وادي المخازن','1578','Bataille de Oued el-Makhazine','1578'],
['معركة إيسلي','1844','Bataille d\'Isly','1844'],
['معركة أنوال','1921','Bataille d\'Anoual','1921'],
['شعار القوات المسلحة الملكية','الله، الوطن، الملك','Devise des FAR','Dieu, la Patrie, le Roi'],
['الرتبة بعد Lieutenant','Capitaine','Le grade après Lieutenant','Capitaine'],
['الرتبة بعد Sergent','Sergent-chef','Le grade après Sergent','Sergent-chef']];
addTab('cards','بطاقات','Cartes','<button class="card" id="card" type="button" style="width:100%;min-height:190px;font:inherit;font-size:1.3rem;color:inherit"></button><p id="pos" style="text-align:center"></p><button class="main" id="next" type="button" data-fr="Carte suivante">البطاقة التالية</button>');
let k=0,back=false;
const draw=()=>{
 const c=cards[k],o=lang==='fr'?2:0;
 $('#card').textContent=c[o+(back?1:0)];
 $('#pos').textContent=`${k+1} / ${cards.length} · ${lang==='fr'?'Touchez la carte pour la retourner':'اضغط على البطاقة لقلبها'}`;
};
$('#card').onclick=()=>{back=!back;draw()};
$('#next').onclick=()=>{k=(k+1)%cards.length;back=false;draw()};

// ---- اختبار بمؤقت ----
addTab('timed','تحدي','Défi','<div class="card" id="tbox"></div>');
const all=[[...Q],[...QF]];
let timer,left,pts,cur;
const say=(ar,fr)=>lang==='fr'?fr:ar;
const home=()=>{
 clearInterval(timer);timer=null;
 $('#tbox').innerHTML=`<h2>${say('تحدي 60 ثانية','Défi 60 secondes')}</h2><p>${say('أفضل نتيجة','Meilleur score')}: ${+get('best')||0}</p><button class="main" type="button">${say('ابدأ','Commencer')}</button>`;
 $('#tbox button').onclick=()=>{left=60;pts=0;ask();timer=setInterval(()=>{if(--left<=0)end();else $('#time').textContent=left},1000)};
};
const ask=()=>{
 const list=all[lang==='fr'?1:0];let q;do{q=list[Math.random()*list.length|0]}while(q[0]===cur);cur=q[0];
 $('#tbox').innerHTML=`<p>⏱ <span id="time">${left}</span> · ✔ ${pts}</p><h2>${q[0]}</h2>`;
 q[1].map((t,i)=>[t,i===q[2]]).sort(()=>Math.random()-.5).forEach(([t,ok])=>{
  const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=t;
  b.onclick=()=>{if(ok)pts++;ask()};$('#tbox').append(b);
 });
};
const end=()=>{
 clearInterval(timer);timer=null;
 if(pts>(+get('best')||0))set('best',pts);
 $('#tbox').innerHTML=`<h2>${say('انتهى الوقت! نتيجتك','Temps écoulé ! Score')}: ${pts}</h2><button class="main" type="button">${say('متابعة','Continuer')}</button>`;
 $('#tbox button').onclick=home;
};

// ---- تكبير الخط ----
let size=+get('size')||100;
const zoom=d=>{size=Math.min(140,Math.max(90,size+d));$('main').style.zoom=size/100;set('size',size)};
$('header').insertAdjacentHTML('beforeend','<div style="margin-top:10px"><button type="button" class="fs" data-d="-10">A−</button> <button type="button" class="fs" data-d="10">A+</button></div>');
document.head.insertAdjacentHTML('beforeend','<style>.fs{background:transparent;color:#ffe8ad;border:1.5px solid #c9a24a;border-radius:20px;padding:4px 14px;font:inherit}</style>');
document.querySelectorAll('.fs').forEach(b=>b.onclick=()=>zoom(+b.dataset.d));
zoom(0);

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-selected',x===b));
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==b.dataset.t);
});
$('#lang').addEventListener('click',()=>{draw();home()});
setLang(lang);draw();home();
})();
