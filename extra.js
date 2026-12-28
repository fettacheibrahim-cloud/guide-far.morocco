(()=>{
const $=s=>document.querySelector(s);
const t=(tag,ar,fr)=>`<${tag} data-fr="${fr}">${ar}</${tag}>`;
const card=(ar,fr,body)=>`<div class="card">${t('h2',ar,fr)}${body}</div>`;
const list=a=>'<ul>'+a.map(x=>t('li',x[0],x[1])).join('')+'</ul>';

// ---- أقسام جديدة ----
const plan=[
['الأسبوعان 1 و2: مشي سريع وجري خفيف 20 دقيقة، 3 مرات. تمارين الضغط والبطن: 3 مجموعات مريحة.','Semaines 1-2 : marche rapide et footing 20 min, 3 fois. Pompes et abdos : 3 séries faciles.'],
['الأسبوعان 3 و4: جري متواصل 25 إلى 30 دقيقة، 3 مرات. أضف القرفصاء والثبات على الساعدين.','Semaines 3-4 : course continue 25 à 30 min, 3 fois. Ajoutez squats et gainage.'],
['الأسبوعان 5 و6: يومان جري هادئ ويوم سرعات قصيرة. زد التكرارات تدريجياً.','Semaines 5-6 : 2 footings et 1 séance de fractionné. Augmentez les répétitions peu à peu.'],
['ابدأ كل حصة بتسخين واختمها بتمديد، وخذ يوم راحة بين الحصص.','Échauffez-vous avant, étirez-vous après, et gardez un jour de repos entre les séances.']];
const faq=[
['أين أسجل؟','Où s\'inscrire ?','في الموقع الرسمي recrutement.far.ma فقط.','Uniquement sur le site officiel recrutement.far.ma.'],
['هل هذا موقع رسمي؟','Ce site est-il officiel ?','لا، هو دليل مستقل غير رسمي.','Non, c\'est un guide indépendant et non officiel.'],
['متى تفتح المباريات القادمة؟','Quand ouvrent les prochains concours ?','لم نتحقق من مواعيد جديدة. تابع الموقع الرسمي.','Nous n\'avons pas vérifié de nouvelles dates. Suivez le site officiel.'],
['كيف أعرف أنني استدعيت؟','Comment savoir si je suis convoqué ?','في دورة 2026 كان الاستدعاء عبر البريد الإلكتروني، فتأكد من صحته.','En 2026, la convocation arrivait par e-mail : vérifiez bien votre adresse.'],
['ما الفرق بين المباراة والخدمة العسكرية؟','Concours ou service militaire : quelle différence ?','المباراة طلب تطوعي للالتحاق بالمهنة. الخدمة العسكرية لها إحصاء خاص تعلنه وزارة الداخلية.','Le concours est une candidature volontaire à une carrière. Le service militaire a son propre recensement, annoncé par le ministère de l\'Intérieur.']];
const sections={
train:['التدريب','Sport',card('برنامج 6 أسابيع','Programme de 6 semaines',list(plan))+'<div class="card warn">'+t('p','برنامج عام وليس معايير الاختبار الرسمية. استشر طبيباً قبل البدء، وتوقف إذا شعرت بألم أو دوار.','Programme général, pas le barème officiel. Consultez un médecin avant de commencer et arrêtez en cas de douleur ou de vertige.')+'</div>'],
faq:['أسئلة','FAQ',faq.map(f=>card(f[0],f[1],t('p',f[2],f[3]))).join('')],
about:['من نحن','À propos',card('عن الموقع','Le site',t('p','دليل مستقل وغير رسمي لمساعدة الشباب على التعرف على القوات المسلحة الملكية والتحضير للمباريات. لا يجمع بيانات شخصية.','Guide indépendant et non officiel pour découvrir les FAR et préparer les concours. Aucune donnée personnelle n\'est collectée.'))
+card('المصادر','Sources','<ul><li><a href="https://recrutement.far.ma">recrutement.far.ma</a></li><li><a href="https://alwadifa-maroc.com">alwadifa-maroc.com</a></li><li><a href="https://lematin.ma">lematin.ma</a></li></ul>'+t('p','آخر تحديث: 28 دجنبر 2026','Dernière mise à jour : 28 décembre 2026'))
+card('تواصل معنا','Contact','<p><a href="https://github.com/fettacheibrahim-cloud/guide-far.morocco/issues">GitHub</a></p>')]};
for(const [id,[ar,fr,html]] of Object.entries(sections)){
 $('nav').insertAdjacentHTML('beforeend',`<button data-t="${id}" aria-selected="false" data-fr="${fr}">${ar}</button>`);
 $('main').insertAdjacentHTML('beforeend',`<section id="${id}" hidden>${html}</section>`);
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-selected',x===b));
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==b.dataset.t);
});

// ---- اختبار بأقسام ----
const base=[[...Q],[...QF]];
const cats=[
['عام','Tout',base[0],base[1]],
['تاريخ','Histoire',[
['متى وقعت معركة وادي المخازن؟',['1578','1844','1912'],0],
['متى وقعت معركة إيسلي؟',['1912','1844','1921'],1],
['في أي سنة فرضت معاهدة الحماية بفاس؟',['1907','1934','1912'],2],
['متى وقعت معركة أنوال؟',['1921','1933','1953'],0],
['متى انطلقت المسيرة الخضراء؟',['6 نونبر 1975','14 ماي 1956','11 يناير 1944'],0]],[
['Quand a eu lieu la bataille de Oued el-Makhazine ?',['1578','1844','1912'],0],
['Quand a eu lieu la bataille d\'Isly ?',['1912','1844','1921'],1],
['En quelle année fut signé le traité de Fès (protectorat) ?',['1907','1934','1912'],2],
['Quand a eu lieu la bataille d\'Anoual ?',['1921','1933','1953'],0],
['Quand la Marche Verte a-t-elle été lancée ?',['6 novembre 1975','14 mai 1956','11 janvier 1944'],0]]],
['رتب','Grades',[
['أي رتبة تأتي مباشرة بعد Lieutenant؟',['Capitaine','Commandant','Sergent'],0],
['ما أعلى رتبة في هذه القائمة؟',['Colonel','Général de division','Commandant'],1],
['أي رتبة من رجال الصف؟',['Adjudant','Lieutenant','Caporal'],2],
['أي رتبة أعلى؟',['Adjudant-chef','Sergent','Caporal-chef'],0]],[
['Quel grade vient juste après Lieutenant ?',['Capitaine','Commandant','Sergent'],0],
['Quel est le grade le plus élevé de cette liste ?',['Colonel','Général de division','Commandant'],1],
['Quel grade appartient aux militaires du rang ?',['Adjudant','Lieutenant','Caporal'],2],
['Quel grade est le plus élevé ?',['Adjudant-chef','Sergent','Caporal-chef'],0]]]];
$('#box').insertAdjacentHTML('beforebegin','<div id="cats" style="display:flex;gap:6px;margin-bottom:10px">'+cats.map((c,k)=>`<button class="opt" data-k="${k}" data-fr="${c[1]}">${c[0]}</button>`).join('')+'</div>');
document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>{
 const c=cats[b.dataset.k];Q.splice(0,Q.length,...c[2]);QF.splice(0,QF.length,...c[3]);
 document.querySelectorAll('#cats button').forEach(x=>x.classList.toggle('ok',x===b));start();
});
$('#cats button').classList.add('ok');

// ---- الوضع الليلي ----
document.head.insertAdjacentHTML('beforeend',`<style>
nav{overflow-x:auto}nav button{flex:1 0 auto}
#dark{float:inline-start;background:transparent;border:1.5px solid #c9a24a;border-radius:30px;padding:6px 12px;font:inherit;color:#ffe8ad}
body.night{background-color:#14110f;color:#eee4cf}
.night .card,.night .opt{background:#201b17;color:#eee4cf;box-shadow:none}
.night .warn{background:#3a2f12}.night h2{color:#f0c96a}.night a{color:#7fd1ad}
.night .opt.ok{background:#1d4a32}.night .opt.no{background:#5a1f1c}
.night nav button[aria-selected=true]{background:#14110f;color:#f0c96a}
.night #info g{fill:#eee4cf;stroke:#201b17!important}
</style>`);
$('header').insertAdjacentHTML('afterbegin','<button id="dark" type="button" aria-label="الوضع الليلي">🌙</button>');
const night=on=>{document.body.classList.toggle('night',on);$('#dark').textContent=on?'☀️':'🌙';try{localStorage.setItem('night',on?'1':'0')}catch(e){}};
$('#dark').onclick=()=>night(!document.body.classList.contains('night'));
let n=false;try{n=localStorage.getItem('night')==='1'}catch(e){}
night(n);

// ---- العمل دون إنترنت ----
document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#8e1b1f">');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
setLang(lang);
})();
