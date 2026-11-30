// ===== v36: ścieżka 3 minuty dla jury, zdanie RODO w rodzinie, (DEMO) przy SOS, tryb seniora włącza prosty język =====
// Koncepcja: Tomasz Krawczyk. Niczego z v3–v35 nie usuwamy ani nie ukrywamy.
// Ścieżka ponownie używa istniejącego pisma z INBOX, kalkulatora terminów (addDays/shift, art. 57 k.p.a.) i szkicu draftReply.
// Nic nie jest wysyłane. Bez płatnych API.
(function(){
const DEMO='<span class="demo">DEMO</span>';
const LI={pl:0,en:1,uk:2,be:3,de:4};
function L(){let l='pl';try{l=localStorage.getItem('v32-lang')||'pl'}catch(_){}return LI[l]!=null?l:'pl'}
function t(k){const a=TX[k];return a?(a[LI[L()]]||a[0]):k}
function lang(){return 'lang="'+L()+'" data-v32skip="1"'}
function e(s){try{return esc(String(s))}catch(_){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}}
function top(){return (location.hash.replace(/^#\//,'')||'home').split(/[/?]/)[0]}
function sub(){return decodeURIComponent((location.hash.split('/')[2]||'').split('?')[0])}
function who(){try{const p=(typeof PERS!=='undefined'&&PERS[S.persona])||{};return p.full||(typeof U!=='undefined'&&U.full)||'Anna Kowalska'}catch(_){return 'Anna Kowalska'}}
function letterData(){try{return (INBOX||[]).find(x=>x.id==1)||null}catch(_){return null}}

const TX={
 title:['Ścieżka 3 minuty','3-minute path','Шлях на 3 хвилини','Шлях на 3 хвіліны','3-Minuten-Pfad'],
 lead:['Jedna historia dla jury: przychodzi pismo, liczymy termin z podstawą prawną, przygotowujemy szkic odpowiedzi. Na końcu wyraźnie: nic nie wysłano.','One story for the jury: a letter arrives, we calculate the deadline with its legal basis, and we draft a reply. At the end it is clear: nothing was sent.','Одна історія для журі: надходить лист, рахуємо строк із правовою підставою, готуємо чернетку відповіді. Наприкінці ясно: нічого не надіслано.','Адна гісторыя для журы: прыходзіць ліст, лічым тэрмін з прававой падставай, рыхтуем чарнавік адказу. Напрыканцы ясна: нічога не адпраўлена.','Eine Geschichte für die Jury: Ein Schreiben kommt an, wir berechnen die Frist mit Rechtsgrundlage und entwerfen die Antwort. Am Ende klar: Es wurde nichts gesendet.'],
 start:['Zacznij','Start','Почати','Пачаць','Starten'],
 next:['Dalej','Next','Далі','Далей','Weiter'],
 back:['Wstecz','Back','Назад','Назад','Zurück'],
 step:['Krok {n} z 4','Step {n} of 4','Крок {n} з 4','Крок {n} з 4','Schritt {n} von 4'],
 s1t:['Przyszło pismo','A letter has arrived','Надійшов лист','Прыйшоў ліст','Ein Schreiben ist angekommen'],
 s1s:['To to samo wezwanie, które leży w skrzynce e-Doręczeń (DEMO).','This is the same summons that is in the e-Doręczenia inbox (DEMO).','Це та сама вимога, що лежить у скриньці e-Doręczenia (DEMO).','Гэта тое самае патрабаванне, што ляжыць у скрынцы e-Doręczenia (DEMO).','Dasselbe Schreiben wie im e-Doręczenia-Postfach (DEMO).'],
 plain:['Po ludzku','In plain language','Простими словами','Простымі словамі','Auf einfache Weise'],
 s2t:['Termin z podstawą prawną','Deadline with legal basis','Строк із правовою підставою','Тэрмін з прававой падставай','Frist mit Rechtsgrundlage'],
 delivered:['Data doręczenia (DEMO)','Delivery date (DEMO)','Дата вручення (DEMO)','Дата ўручэння (DEMO)','Zustelldatum (DEMO)'],
 letterDt:['Data wezwania','Date of the summons','Дата вимоги','Дата патрабавання','Datum des Schreibens'],
 buyDt:['Zakup pojazdu','Vehicle purchase','Купівля авто','Купля аўто','Fahrzeugkauf'],
 rawEnd:['Koniec 7 dni (11.11 – święto)','End of the 7 days (11.11 – public holiday)','Кінець 7 днів (11.11 – свято)','Канец 7 дзён (11.11 – свята)','Ende der 7 Tage (11.11 – Feiertag)'],
 afterShift:['Po przesunięciu (art. 57 § 4 k.p.a.)','After the shift (Art. 57 § 4 k.p.a.)','Після перенесення (ст. 57 § 4 k.p.a.)','Пасля пераносу (арт. 57 § 4 k.p.a.)','Nach der Verschiebung (Art. 57 § 4 k.p.a.)'],
 days:['Długość terminu z wezwania','Period stated in the summons','Тривалість строку з вимоги','Даўжыня тэрміну з патрабавання','Frist laut Schreiben'],
 last:['Ostatni dzień na odpowiedź','Last day to reply','Останній день на відповідь','Апошні дзень на адказ','Letzter Tag für die Antwort'],
 base:['Podstawa liczenia dni','Legal basis for counting the days','Підстава лічби днів','Падстава ліку дзён','Rechtsgrundlage für die Frist'],
 kpa:['art. 57 § 1 i § 4 k.p.a. – termin liczy się od dnia po doręczeniu; jeśli koniec wypada w sobotę, niedzielę lub święto, przesuwa się na najbliższy dzień roboczy.','Art. 57 §§ 1 and 4 of the Polish Code of Administrative Procedure: the period runs from the day after delivery; if the last day is a Saturday, Sunday or public holiday, it moves to the next business day.','ст. 57 § 1 і § 4 k.p.a. – строк рахується з дня після вручення; якщо кінець випадає на суботу, неділю або свято, його переносять на найближчий робочий день.','арт. 57 § 1 і § 4 k.p.a. – тэрмін лічыцца з дня пасля ўручэння; калі канец выпадае на суботу, нядзелю або свята, ён пераносіцца на бліжэйшы працоўны дзень.','Art. 57 §§ 1 und 4 k.p.a.: Die Frist läuft ab dem Tag nach der Zustellung; fällt das Ende auf Samstag, Sonntag oder Feiertag, verschiebt sie sich auf den nächsten Werktag.'],
 shift:['11 listopada to Narodowe Święto Niepodległości, więc art. 57 § 4 k.p.a. przesuwa termin na najbliższy dzień roboczy: 12.11.2026.','11 November is Independence Day, so Art. 57 § 4 k.p.a. moves the deadline to the next business day: 12.11.2026.','11 листопада – Національне свято Незалежності, тож ст. 57 § 4 k.p.a. переносить строк на наступний робочий день: 12.11.2026.','11 лістапада – Нацыянальнае свята Незалежнасці, таму арт. 57 § 4 k.p.a. пераносіць тэрмін на наступны працоўны дзень: 12.11.2026.','Der 11. November ist Unabhängigkeitstag, daher verschiebt Art. 57 § 4 k.p.a. die Frist auf den nächsten Werktag: 12.11.2026.'],
 noshift:['Ten termin wypada w dzień roboczy, więc bez przesunięcia. Gdyby wypadał w sobotę, niedzielę lub święto, art. 57 § 4 k.p.a. przesunąłby go na najbliższy dzień roboczy.','This deadline falls on a business day, so it is not moved. If it fell on a Saturday, Sunday or public holiday, Art. 57 § 4 would move it to the next business day.','Цей строк випадає на робочий день, тож без перенесення. Якби випадав на суботу, неділю або свято, ст. 57 § 4 k.p.a. перенесла б його на наступний робочий день.','Гэты тэрмін выпадае на працоўны дзень, таму без пераносу. Калі б выпадаў на суботу, нядзелю або свята, арт. 57 § 4 k.p.a. перанёс бы яго на наступны працоўны дзень.','Diese Frist fällt auf einen Werktag, daher keine Verschiebung. Fiele sie auf Samstag, Sonntag oder Feiertag, würde Art. 57 § 4 k.p.a. sie auf den nächsten Werktag verschieben.'],
 calc:['To ten sam mechanizm, co w kalkulatorze terminów.','This is the same mechanism as in the deadline calculator.','Це той самий механізм, що в калькуляторі строків.','Гэта той самы механізм, што ў калькулятары тэрмінаў.','Derselbe Mechanismus wie im Fristrechner.'],
 s3t:['Szkic odpowiedzi','Draft reply','Чернетка відповіді','Чарнавік адказу','Antwortentwurf'],
 s3s:['Asystent przygotował szkic. Możesz go poprawić. Nic nie wyjdzie z telefonu bez Twojego potwierdzenia.','The assistant prepared a draft. You can edit it. Nothing leaves this phone without your confirmation.','Асистент підготував чернетку. Можете її виправити. Нічого не вийде з телефона без вашого підтвердження.','Памочнік падрыхтаваў чарнавік. Можаце яго выправіць. Нічога не выйдзе з тэлефона без вашага пацверджання.','Der Assistent hat einen Entwurf erstellt. Sie können ihn ändern. Ohne Ihre Bestätigung verlässt nichts das Handy.'],
 sign:['Podpisz (DEMO) – nic nie zostanie wysłane','Sign (DEMO) – nothing will be sent','Підписати (DEMO) – нічого не буде надіслано','Падпісаць (DEMO) – нічога не будзе адпраўлена','Signieren (DEMO) – es wird nichts gesendet'],
 s4t:['Nic nie wysłano (DEMO)','Nothing was sent (DEMO)','Нічого не надіслано (DEMO)','Нічога не адпраўлена (DEMO)','Nichts wurde gesendet (DEMO)'],
 s4s:['To była symulacja. Żadne pismo nie trafiło do urzędu. W prawdziwej usłudze dopiero po Twoim podpisie poszłoby na skrzynkę e-Doręczeń.','This was a simulation. No letter was sent to the office. In a real service it would go to the e-Doręczenia inbox only after your signature.','Це була симуляція. Жоден лист не потрапив до установи. У справжній послузі він пішов би на скриньку e-Doręczenia лише після вашого підпису.','Гэта была сімуляцыя. Ніякі ліст не трапіў у ўстанову. У сапраўднай паслузе ён пайшоў бы на скрынку e-Doręczenia толькі пасля вашага подпісу.','Das war eine Simulation. Es wurde kein Schreiben an das Amt geschickt. In einem echten Dienst ginge es erst nach Ihrer Signatur an das e-Doręczenia-Postfach.'],
 inbox:['Otwórz skrzynkę','Open the inbox','Відкрити скриньку','Адкрыць скрынку','Postfach öffnen'],
 home:['Wróć na start','Back to home','Повернутися на початок','Вярнуцца на пачатак','Zurück zum Start'],
 more:['Zobacz pismo w skrzynce','See the letter in the inbox','Дивитися лист у скриньці','Глядзець ліст у скрынцы','Schreiben im Postfach ansehen'],
 tip:['Ścieżka 3 minuty: pismo, termin z podstawą prawną, szkic odpowiedzi – nic nie wysłano.','3-minute path: a letter, a deadline with its legal basis, a draft reply – nothing was sent.','Шлях на 3 хвилини: лист, строк із підставою, чернетка відповіді – нічого не надіслано.','Шлях на 3 хвіліны: ліст, тэрмін з падставай, чарнавік адказу – нічога не адпраўлена.','3-Minuten-Pfad: Schreiben, Frist mit Rechtsgrundlage, Entwurf – nichts wurde gesendet.'],
 guideLead:['Dla jury: jedna krótka ścieżka od pisma do szkicu odpowiedzi.','For the jury: one short path from a letter to a draft reply.','Для журі: один короткий шлях від листа до чернетки відповіді.','Для журы: адзін кароткі шлях ад ліста да чарнавіка адказу.','Für die Jury: ein kurzer Pfad vom Schreiben zum Antwortentwurf.'],
 rodo:['Samo pokrewieństwo nie daje dostępu do danych osoby dorosłej. Dostęp wymaga zakresu i zgody (RODO).','Kinship alone does not give access to an adult’s data. Access needs a defined scope and consent (GDPR).','Сама спорідненість не дає доступу до даних дорослої особи. Доступ потребує обсягу і згоди (GDPR / RODO).','Самое сваяцтва не дае доступу да даных дарослай асобы. Доступ патрабуе абсягу і згоды (GDPR / RODO).','Verwandtschaft allein gibt keinen Zugriff auf Daten einer erwachsenen Person. Der Zugriff braucht einen Umfang und eine Einwilligung (DSGVO / RODO).']
};
function step(){const n=+sub();return (n>=1&&n<=4)?n:1}
function go(n){location.hash='#/3-minuty/'+n}
function draftTxt(){
 const name=who();
 return 'Szanowni Państwo,\nw odpowiedzi na wezwanie z dnia 19.10.2026 informuję, że w załączeniu przesyłam deklarację PCC-3 dotyczącą zakupu pojazdu Toyota Corolla (VIN JTDBR32E720123456) oraz potwierdzenie zapłaty 900 zł.\nZ poważaniem\n'+name;
}
function termInfo(){
 const d0=new Date('2026-11-04T12:00:00');
 const raw=(typeof addDays==='function')?addDays(d0,7):new Date('2026-11-11T12:00:00');
 const out=(typeof shift==='function')?shift(raw):{d:raw,moved:[]};
 const fmtD=(typeof fmt==='function')?fmt:d=>d.toLocaleDateString('pl-PL');
 return {delivered:fmtD(d0), raw:fmtD(raw), end:fmtD(out.d), moved:out.moved||[], n:7};
}
function nav(n,next,extra){
 const nxt=(next==null)?((n<4)?'<button type="button" class="btn v36big" onclick="v36Go('+(n+1)+')">'+e(t('next'))+'</button>':''):next;
 return '<div class="v36nav">'
  +(n>1?'<button type="button" class="btn ghost v36big" onclick="v36Go('+(n-1)+')">'+e(t('back'))+'</button>':'')
  +nxt+(extra||'')+'</div>';
}
function wrap(n,inner,extraBtn){
 const bar='<p class="v36step" '+lang()+'>'+e(t('step').replace('{n}',n))+' · '+DEMO+'</p>'
  +'<div class="v36dots" aria-hidden="true">'+[1,2,3,4].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</div>';
 const autoNext=n<3; // krok 3 kończy się podpisem, bez osobnego „Dalej”
 shell(t('title'),'<div class="v36path" '+lang()+'>'+bar+inner+nav(n,autoNext?null:'',extraBtn)+'</div>',{tab:'more'});
}
window.v36Go=function(n){go(n)};
window.v36Sign=function(){
 const txt=(document.getElementById('v36draft')||{}).value||draftTxt();
 try{sessionStorage.setItem('v36-draft',txt)}catch(_){}
 try{
  eidSign('Odpowiedź do US (ścieżka 3 minuty)',function(){
   try{if(S&&S.cases)S.cases.push({t:'Odpowiedź do US (PCC-3)',no:caseNo(),st:'Symulacja – nic nie wysłano'});save()}catch(_){}
   go(4);
  });
 }catch(_){go(4)}
};
function page(){
 const n=step();
 const m=letterData();
 if(n===1){
  wrap(1,'<div class="alert b">📩<div><b>'+e(t('s1t'))+'</b><br>'+e(t('s1s'))+'</div></div>'
   +(m?('<div class="card v36letter"><p class="muted">'+e(m.od)+' · DEMO</p><h3>'+e(m.t)+'</h3><p>'+e(m.body)+'</p></div>'
     +'<div class="alert g">🗣️<div><b>'+e(t('plain'))+':</b> '+e(m.prosto)+'</div></div>')
    :'<p class="muted">DEMO</p>')
   +'<a class="btn ghost v36big" href="#/letter/1">'+e(t('more'))+'</a>');
  return;
 }
 if(n===2){
  const tm=termInfo();
  const shifted=tm.moved&&tm.moved.length;
  wrap(2,'<div class="card"><h3>'+e(t('s2t'))+'</h3>'
   +'<div class="row"><span class="muted">'+e(t('letterDt'))+'</span><b>19.10.2026</b></div>'
   +'<div class="row"><span class="muted">'+e(t('buyDt'))+'</span><b>20.10.2026</b></div>'
   +'<div class="row"><span class="muted">'+e(t('delivered'))+'</span><b>4.11.2026</b></div>'
   +'<div class="row"><span class="muted">'+e(t('days'))+'</span><b>'+tm.n+' dni</b></div>'
   +'<div class="row"><span class="muted">'+e(t('rawEnd'))+'</span><b>11.11.2026</b></div>'
   +'<div class="row"><span class="muted">'+e(t('afterShift'))+'</span><b>12.11.2026</b></div>'
   +'<p class="v36law"><b>'+e(t('base'))+':</b> '+e(t('kpa'))+'</p>'
   +'<div class="alert '+(shifted?'y':'g')+'">⏱️<div>'+e(shifted?t('shift'):t('noshift'))+'</div></div>'
   +'<p class="muted">'+e(t('calc'))+' <a href="#/deadline">⚖️</a></p></div>');
  return;
 }
 if(n===3){
  let txt=draftTxt();
  try{const s=sessionStorage.getItem('v36-draft');if(s)txt=s}catch(_){}
  wrap(3,'<div class="card"><h3>'+e(t('s3t'))+'</h3><p class="muted">'+e(t('s3s'))+'</p>'
   +'<textarea id="v36draft" rows="8">'+e(txt)+'</textarea></div>',
   '<button type="button" class="btn v36big" onclick="v36Sign()">✍️ '+e(t('sign'))+'</button>');
  return;
 }
 // step 4 – end screen
 shell(t('s4t'),'<div class="v36path v36done" '+lang()+'>'
  +'<div class="v36hero">✅</div>'
  +'<div class="alert g v36end"><div><b>'+e(t('s4t'))+'</b><br>'+e(t('s4s'))+'</div></div>'
  +'<a class="btn v36big" href="#/inbox">'+e(t('inbox'))+'</a>'
  +'<a class="btn ghost v36big" href="#/home">'+e(t('home'))+'</a>'
  +'<a class="btn ghost v36big" href="#/3-minuty/1">'+e(t('start'))+'</a>'
  +'</div>',{tab:'more',back:false});
}
function pageStart(){
 shell(t('title'),'<div class="v36path" '+lang()+'>'
  +'<div class="alert b">🎬<div><b>'+e(t('title'))+'</b> '+DEMO+'<br>'+e(t('lead'))+'</div></div>'
  +'<button type="button" class="btn v36big" onclick="v36Go(1)">▶ '+e(t('start'))+'</button>'
  +'<p class="muted">#/3-minuty · #/sciezka</p>'
  +'</div>',{tab:'more'});
}

// ---------- senior mode also turns on plain language, reversibly ----------
const PREV='_simpleBeforeSenior';
function armSenior(on){
 const now=!!(typeof S!=='undefined'&&S.senior);
 if(on&&!now){
  try{if(S[PREV]===undefined)S[PREV]=!!S.simple}catch(_){}
  try{S.simple=true}catch(_){}
 }else if(!on&&now){
  try{if(S[PREV]!==undefined){S.simple=!!S[PREV];delete S[PREV]}}catch(_){}
 }
 try{S.senior=!!on;save()}catch(_){}
 try{document.body.classList.toggle('senior',!!on)}catch(_){}
}
function hookSenior(){
 if(window.v31Senior&&!window.v31Senior._v36){
  window.v31Senior=function(){
   const next=!S.senior;
   armSenior(next);
   try{route()}catch(_){}
   try{if(typeof syncPanel==='function')syncPanel()}catch(_){}
   try{toast(next?'Tryb seniora włączony: duże litery i proste słowa':'Tryb seniora wyłączony')}catch(_){}
  };
  window.v31Senior._v36=1;
 }
 if(typeof settings==='function'&&!settings._v36){
  const _s=settings;
  settings=function(){
   _s.apply(this,arguments);
   try{patchSettings()}catch(_){}
  };
  settings._v36=1;
 }
}
function patchSettings(){
 const sc=app&&app.querySelector('.scroll');if(!sc)return;
 sc.querySelectorAll('label.chk').forEach(lab=>{
  const inp=lab.querySelector('input[type=checkbox]');if(!inp||inp.dataset.v36)return;
  const txt=lab.textContent||'';
  if(/Duży tekst|Large text|велик|Große Schrift|czytanie na głos|reading aloud/i.test(txt)){
   inp.dataset.v36='sen';
   inp.onchange=function(){armSenior(this.checked);settings()};
  }
 });
 sc.querySelectorAll('button').forEach(b=>{
  if(b.dataset.v36)return;
  if(/Włącz wszystko|Turn everything|усе одним|Alles einschalten/i.test(b.textContent||'')){
   b.dataset.v36='all';
   b.onclick=function(){
    try{if(!S.senior&&S[PREV]===undefined)S[PREV]=!!S.simple}catch(_){}
    try{S.senior=S.contrast=S.simple=true;save();document.body.classList.toggle('senior',true);document.body.classList.toggle('contrast',true)}catch(_){}
    location.hash='#/home';
   };
  }
 });
}

// ---------- inject links ----------
function injectTips(){
 document.querySelectorAll('.v31panel .v31tips, .v31panel.inapp .v31tips').forEach(ol=>{
  let li=ol.querySelector('.v36tip');const key=L();
  if(li&&li.dataset.k===key)return;if(li)li.remove();
  ol.insertAdjacentHTML('afterbegin','<li class="v36tip" data-k="'+key+'" '+lang()+'><span>1</span><div><b>'+e(t('title'))+'</b> – '+e(t('tip'))+' <a href="#/3-minuty">'+e(t('start'))+' ›</a></div></li>');
  [...ol.children].forEach((el,i)=>{const s=el.querySelector(':scope > span');if(s&&/^\d+$/.test(s.textContent.trim()))s.textContent=String(i+1)});
 });
}
function injectGuide(sc){
 if(!sc||sc.querySelector('#v36guide'))return;
 sc.insertAdjacentHTML('afterbegin','<a id="v36guide" class="v36banner" href="#/3-minuty" '+lang()+'><b>🎬 '+e(t('title'))+'</b><small>'+e(t('guideLead'))+' · DEMO</small></a>');
}
function injectFam(sc){
 if(!sc||sc.querySelector('#v36rodo'))return;
 sc.insertAdjacentHTML('afterbegin','<p id="v36rodo" class="v36rodo" '+lang()+'>'+e(t('rodo'))+'</p>');
}
function injectSide(){
 const j=document.querySelector('.side ul.jump');if(!j||document.getElementById('v36side'))return;
 j.insertAdjacentHTML('afterbegin','<li class="sep" id="v36side">Ścieżka dla jury</li><li><a href="#/3-minuty">🎬 Ścieżka 3 minuty (DEMO)</a></li>');
}
function inject(){
 const p=top();const sc=app&&app.querySelector('.scroll');
 try{injectTips()}catch(_){}
 try{injectSide()}catch(_){}
 try{if(p==='guide'&&sc)injectGuide(sc)}catch(_){}
 try{if(p==='family'&&sc)injectFam(sc)}catch(_){}
 try{if(p==='settings')patchSettings()}catch(_){}
}

const R={'3-minuty':()=>sub()?page():pageStart(),'sciezka':()=>sub()?page():pageStart(),'3minuty':()=>sub()?page():pageStart()};
const _r=route;
route=function(){const p=top();if(R[p]){try{clearInterval(threatT)}catch(_){}try{clearInterval(camT)}catch(_){}try{clearInterval(window.v30T)}catch(_){}try{clearInterval(window.v33T)}catch(_){}const o=R[p]();try{inject()}catch(_){}return o}
 const out=_r.apply(this,arguments);try{inject()}catch(_){}return out};
window.route=route;onhashchange=route;
hookSenior();

try{if(typeof ALL!=='undefined'&&ALL.push)ALL.push(['🎬','Ścieżka 3 minuty – pismo, termin, szkic','#/3-minuty','ścieżka 3 minuty jury pismo termin szkic demo sciezka']);}catch(_){}
try{if(typeof INT!=='undefined'&&INT.unshift)INT.unshift([/ścieżka 3 min|sciezka 3 min|3 minuty|pokaż ścieżkę/i,'#/3-minuty','Pokażę krótką ścieżkę: pismo z urzędu, termin z podstawą prawną i szkic odpowiedzi. Nic nie zostanie wysłane.']);}catch(_){}

const css=document.createElement('style');css.textContent=`
.v36path{max-width:100%;overflow-wrap:anywhere}
.v36step{margin:0 0 6px;color:var(--mut);font-weight:700}
.v36dots{display:flex;gap:6px;margin:0 0 12px}
.v36dots i{flex:1;height:6px;border-radius:4px;background:#d6dbe6}
.v36dots i.on{background:#1a6b3c}
.v36letter{background:#fffdf6}
.v36law{line-height:1.45;margin:10px 0}
.v36nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 8px}
.v36big{width:100%;white-space:normal;text-align:center}
.v36nav .v36big{flex:1 1 140px}
.v36banner{display:flex;flex-direction:column;gap:2px;background:linear-gradient(135deg,#143d2c,#1a6b3c);color:#fff;border-radius:16px;padding:14px 16px;text-decoration:none;margin:0 0 10px;font-weight:800}
.v36banner small{font-weight:600;opacity:.95;line-height:1.35}
.v36rodo{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#eef4ff;line-height:1.45}
.v36hero{font-size:3.2em;text-align:center;margin:8px 0}
.v36end{font-size:1.05em}
.v36done .btn{margin:6px 0}
.v36path textarea{width:100%;box-sizing:border-box;min-height:10em;font-size:1em}
body.senior .v36big{min-height:56px;font-size:1.15em}
body.senior .v36banner{font-size:1.05em;padding:16px}
body.senior .v36rodo{font-size:1.05em}
@media(max-width:420px){.v36nav .v36big{flex:1 1 100%}}
`;document.head.appendChild(css);
try{inject()}catch(_){}
[80,400,1200].forEach(ms=>setTimeout(()=>{try{hookSenior();inject()}catch(_){}},ms));
})();
