// ===== v35: dwanaście nowych spraw (DEMO) =====
// Koncepcja własna (Tomasz Krawczyk). Inspiracje z innych państw i z ostatnich komunikatów
// rozwinięte, nie skopiowane. Pełnomocnictwa pocztowego w dwóch telefonach nie budujemy.
// Fakty tylko ze źródeł oficjalnych (linki na ekranach). Wszystkie dane fikcyjne.
// Nic nie jest wysyłane. Bez płatnych API. Niczego z v3–v34 nie usuwamy ani nie ukrywamy.
// Łańcuch Gemma → reguły → Bielik bez zmian.
(function(){
const DEMO='<span class="demo">DEMO</span>';
const SRC={
 cyber:'https://www.gov.pl/web/cyfryzacja/cyber-piatka--ministerstwo-cyfryzacji-proponuje-nowe-zasady-ochrony-danych',
 park:'https://www.gov.pl/web/gov/uzyskaj-karte-parkingowa',
 parkDoc:'https://www.info.mobywatel.gov.pl/dokumenty/legitymacja-osoby-niepelnosprawnej',
 docs:'https://www.info.mobywatel.gov.pl/dokumenty',
 mswia:'https://www.gov.pl/web/mswia/minister-marcin-kierwinski-podpisal-list-intencyjny-ws-systemu-ostrzegania-ludnosci-cywilnej-cell-broadcast',
 epit:'https://podatki.gov.pl/twoj-e-pit-rozlicz-roczny-pit-online',
 epitGov:'https://www.gov.pl/web/finanse/rozliczenie-pit-za-2025-rok-jak-sie-zalogowac-do-uslugi-twoj-e-pit',
 korea:'https://www.korea.kr/news/policyNewsView.do?newsId=148976793',
 ee:'https://ria.ee/en/state-information-system/personal-services/proactive-government-services',
 eudi:'https://www.gov.pl/web/cyfryzacja/rzad-przyjal-projekt-ustawy-o-europejskim-portfelu-tozsamosci-cyfrowej',
 premier:'https://www.gov.pl/web/premier/projekt-ustawy-o-zmianie-ustawy-o-uslugach-zaufania-oraz-identyfikacji-elektronicznej-oraz-niektorych-innych-ustaw3',
 kw:'https://www.gov.pl/web/cyfryzacja/ksiegi-wieczyste-w-mobywatelu-nowa-usluga-w-aplikacji',
 dc4eu:'https://ec.europa.eu/digital-building-blocks/sites/spaces/EUDIGITALIDENTITYWALLET/pages/920064520/LSP-DC4EU',
 locker:'https://www.digilocker.gov.in/',
 cukr:'https://www.gov.pl/web/udsc/CUKR-procedura',
 poczta:'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/prawo-pocztowe-17938059/art-38'
};
const LI={pl:0,en:1,uk:2,be:3,de:4};
function L(){let l='pl';try{l=localStorage.getItem('v32-lang')||'pl'}catch(_){}return LI[l]!=null?l:'pl'}
function t(k){const a=TX[k];return a?(a[LI[L()]]||a[0]):k}
function lang(){return 'lang="'+L()+'"'}
function e(s){try{return esc(String(s))}catch(_){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}}
function top(){return (location.hash.replace(/^#\//,'')||'home').split(/[/?]/)[0]}
function sub(){return decodeURIComponent((location.hash.split('/')[2]||'').split('?')[0])}
function per(){return (typeof S!=='undefined'&&S.persona)||'anna'}
function P(){try{return (typeof PERS!=='undefined'&&PERS[per()])||{}}catch(_){return {}}}
function who(){return P().full||'Anna Kowalska'}
function city(){return P().city||'Warszawa'}
function ld(k,d){try{const j=JSON.parse(localStorage.getItem(k)||'null');return j==null?d:j}catch(_){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}
function a(href,label){return '<a href="'+href+'" target="_blank" rel="noopener">'+e(label)+'</a>'}
function qrBox(txt){try{const q=qrcode(0,'M');q.addData(txt);q.make();const n=q.getModuleCount();return q.createSvgTag({cellSize:S&&S.senior?5:4,margin:2})}catch(_){return '<div class="v35noqr">QR</div>'}}
function pin(what,cb){const m=modal('<h3>🔒 '+t('pinT')+'</h3><p class="muted">'+t('pinS')+'</p><p class="muted">'+e(what)+'</p><label>'+t('pinL')+'</label><input id="v35pin" inputmode="numeric" maxlength="6" placeholder="••••" aria-label="PIN"><button type="button" class="btn" id="v35pok">'+t('pinOk')+'</button><button type="button" class="btn ghost" onclick="closeModal()">'+t('cancel')+'</button>');
 m.querySelector('#v35pok').onclick=()=>{if((m.querySelector('#v35pin').value||'').length<4)return toast(t('pinNeed'));closeModal();cb()}}

const TX={
 demo:['To jest pokaz DEMO. Dane są fikcyjne. Nic nie zostaje wysłane z tej przeglądarki.','This is a DEMO. The data is fictional. Nothing is sent from this browser.','Це показ DEMO. Дані вигадані. З цього браузера нічого не надсилається.','Гэта паказ DEMO. Даныя выдуманыя. З гэтага браўзера нічога не адпраўляецца.','Dies ist eine DEMO. Die Daten sind fiktiv. Aus diesem Browser wird nichts gesendet.'],
 src:['Źródła','Sources','Джерела','Крыніцы','Quellen'],
 cancel:['Anuluj','Cancel','Скасувати','Скасаваць','Abbrechen'],
 back:['Wróć','Back','Назад','Назад','Zurück'],
 open:['Otwórz','Open','Відкрити','Адкрыць','Öffnen'],
 next:['Dalej','Next','Далі','Далей','Weiter'],
 you:['Ty','You','Ви','Вы','Sie'],
 mom:['mama','mum','мама','маці','Mutter'],
 son:['syn','son','син','сын','Sohn'],
 dau:['córka','daughter','донька','дачка','Tochter'],
 dep:['osoba bliska pod opieką','dependant in your care','близька людина під опікою','блізкі чалавек пад апекай','Angehörige in Ihrer Betreuung'],
 pinT:['Potwierdź, że to Ty','Confirm it is you','Підтвердьте, що це ви','Пацвердзіце, што гэта вы','Bestätigen Sie, dass Sie es sind'],
 pinS:['W prawdziwej aplikacji jest Face ID, odcisk palca albo PIN. W pokazie wpisz dowolne 4 cyfry.','In the real app this would be Face ID, a fingerprint or a PIN. In the demo, enter any 4 digits.','У справжній програмі це Face ID, відбиток або PIN. У показі введіть будь-які 4 цифри.','У сапраўднай праграме гэта Face ID, адбітак або PIN. У паказе ўвядзіце любыя 4 лічбы.','In der echten App wären das Face ID, ein Fingerabdruck oder eine PIN. In der Demo geben Sie beliebige 4 Ziffern ein.'],
 pinL:['PIN do potwierdzenia','Confirmation PIN','PIN для підтвердження','PIN для пацверджання','Bestätigungs-PIN'],
 pinOk:['Potwierdź','Confirm','Підтвердити','Пацвердзіць','Bestätigen'],
 pinNeed:['PIN musi mieć co najmniej 4 cyfry.','The PIN must have at least 4 digits.','PIN має мати щонайменше 4 цифри.','PIN мусіць мець прынамсі 4 лічбы.','Die PIN muss mindestens 4 Ziffern haben.'],
 law:['Status prawny','Legal status','Правовий статус','Прававы статус','Rechtsstatus'],
 // 1 medical
 medT:['Alert o zdarzeniu medycznym','Medical event alert','Сповіщення про медичну подію','Апавяшчэнне пра медыцынскую падзею','Hinweis zu einem medizinischen Ereignis'],
 medLead:['Dostajesz sygnał, że w systemie odnotowano receptę, wizytę albo świadczenie na Twoje dane. W powiadomieniu nie ma nazwy leku ani rozpoznania. Szczegóły zobaczysz w Internetowym Koncie Pacjenta (IKP) po zalogowaniu.','You get a signal that a prescription, visit or service was recorded under your data. The notification does not show the medicine name or a diagnosis. You will see the details in the Internet Patient Account (IKP) after signing in.','Ви отримуєте сигнал, що в системі зафіксовано рецепт, візит або послугу на ваші дані. У сповіщенні немає назви ліків і діагнозу. Подробиці побачите в Інтернет-кабінеті пацієнта (IKP) після входу.','Вы атрымліваеце сігнал, што ў сістэме зафіксаваны рэцэпт, візіт або паслуга на вашыя даныя. У апавяшчэнні няма назвы лекаў і дыягназу. Падрабязнасці ўбачыце ў Інтэрнэт-кабінеце пацыента (IKP) пасля ўваходу.','Sie erhalten ein Signal, dass unter Ihren Daten ein Rezept, ein Besuch oder eine Leistung erfasst wurde. Die Benachrichtigung zeigt weder Medikamentennamen noch Diagnose. Die Details sehen Sie nach der Anmeldung im Internetpatientenkonto (IKP).'],
 medLaw:['To projekt przepisów Ministerstwa Cyfryzacji („Cyber Piątka”), nie uruchomiona jeszcze usługa.','This is a Ministry of Digital Affairs bill proposal (“Cyber Piątka”), not a live service yet.','Це проєкт норм Міністерства цифровізації («Кіберп’ятірка»), ще не запущена послуга.','Гэта праект нормаў Міністэрства лічбавізацыі («Кіберпяцёрка»), яшчэ не запушчаная паслуга.','Dies ist ein Gesetzgebungsvorschlag des Digitalministeriums („Cyber Piątka”), noch kein laufender Dienst.'],
 medHome:['Zarejestrowano zdarzenie medyczne na Twoje dane.','A medical event was recorded under your data.','На ваші дані зареєстровано медичну подію.','На вашыя даныя зарэгістравана медыцынская падзея.','Unter Ihren Daten wurde ein medizinisches Ereignis erfasst.'],
 medHomeSub:['Bez nazwy leku i rozpoznania. Dotknij, żeby zobaczyć, co się stało.','No medicine name or diagnosis. Tap to see what happened.','Без назви ліків і діагнозу. Торкніться, щоб побачити, що сталося.','Без назвы лекаў і дыягназу. Дакраніцеся, каб убачыць, што сталася.','Ohne Medikamentennamen und Diagnose. Tippen Sie, um zu sehen, was geschehen ist.'],
 medSee:['Zobacz szczegóły w IKP (DEMO)','See details in IKP (DEMO)','Переглянути деталі в IKP (DEMO)','Глядзець падрабязнасці ў IKP (DEMO)','Details in IKP ansehen (DEMO)'],
 medOk:['Rozpoznaję to zdarzenie','I recognise this event','Я впізнаю цю подію','Я пазнаю гэтую падзею','Ich erkenne dieses Ereignis'],
 medBad:['Nie rozpoznaję – to może być wyłudzenie','I do not recognise this – it may be fraud','Не впізнаю – це може бути шахрайство','Не пазнаю – гэта можа быць махлярства','Ich erkenne das nicht – möglicherweise Betrug'],
 medFam:['Zdarzenia bliskich w tym pokazie','Events of people close to you in this demo','Події близьких у цьому показі','Падзеі блізкіх у гэтым паказе','Ereignisse Angehöriger in dieser Demo'],
 medSaved:['Zapisano tylko na tym telefonie (DEMO).','Saved only on this phone (DEMO).','Збережено лише на цьому телефоні (DEMO).','Захавана толькі на гэтым тэлефоне (DEMO).','Nur auf diesem Telefon gespeichert (DEMO).'],
 medTypeRx:['Wystawiono receptę','A prescription was issued','Виписано рецепт','Выпісаны рэцэпт','Ein Rezept wurde ausgestellt'],
 medTypeVis:['Zarejestrowano wizytę lub świadczenie','A visit or service was recorded','Зареєстровано візит або послугу','Зарэгістраваны візіт або паслуга','Ein Besuch oder eine Leistung wurde erfasst'],
 medAfter:['W prawdziwej usłudze szczegóły są w IKP po zalogowaniu. Na zablokowanym ekranie nie pokażemy rozpoznania.','In the real service the details are in IKP after you sign in. We still will not show a diagnosis on the lock screen.','У справжній послузі подробиці є в IKP після входу. На заблокованому екрані діагнозу не покажемо.','У сапраўднай паслузе падрабязнасці ёсць у IKP пасля ўваходу. На заблакаваным экране дыягназу не пакажам.','Im echten Dienst stehen die Details nach der Anmeldung im IKP. Eine Diagnose zeigen wir auf dem Sperrbildschirm weiterhin nicht.'],
 // 2 parking
 parkT:['Karta parkingowa osoby z niepełnosprawnością','Disability parking card','Картка для паркування особи з інвалідністю','Картка для паркоўкі асобы з інваліднасцю','Parkausweis für Menschen mit Behinderung'],
 parkLead:['W oficjalnym mObywatelu jest cyfrowa legitymacja osoby niepełnosprawnej, ale nie ma karty parkingowej na kopertę. Ten pokaz przedstawia, jak taka karta mogłaby wyglądać w telefonie, z kodem QR dla kontroli.','The official mObywatel app has a digital disability ID card, but not the parking card used for reserved bays. This demo shows how that parking card could look on the phone, with a QR code for checks.','В офіційному mObywatel є цифрове посвідчення особи з інвалідністю, але немає картки для паркування. Цей показ демонструє, як така картка могла б виглядати в телефоні, з QR-кодом для перевірки.','У афіцыйным mObywatel ёсць лічбавае пасведчанне асобы з інваліднасцю, але няма карткі для паркоўкі. Гэты паказ паказвае, як такая картка магла б выглядаць у тэлефоне, з QR-кодам для праверкі.','In der offiziellen mObywatel-App gibt es einen digitalen Schwerbehindertenausweis, aber nicht den Parkausweis für gekennzeichnete Plätze. Diese Demo zeigt, wie dieser Ausweis auf dem Telefon aussehen könnte, mit einem QR-Code zur Kontrolle.'],
 parkLaw:['Dziś wniosek o kartę składa się osobiście w zespole orzekania, bez pełnomocnika. Wniosek z telefonu wymagałby zmiany prawa. Sam dokument w telefonie to koncepcja.','Today the application must be filed in person at the assessment board, without a proxy. Filing from the phone would require a change in the law. The on-phone document itself is a concept.','Сьогодні заяву на картку подають особисто в комісії, без представника. Подання з телефона потребувало б зміни закону. Сам документ у телефоні — концепція.','Сёння заяву на картку падаюць асабіста ў камісіі, без прадстаўніка. Падаванне з тэлефона патрабавала б змены закона. Сам дакумент у тэлефоне — канцэпцыя.','Heute muss der Antrag persönlich beim Feststellungsausschuss gestellt werden, ohne Bevollmächtigten. Ein Antrag vom Telefon würde eine Gesetzesänderung erfordern. Das Dokument auf dem Telefon ist ein Konzept.'],
 parkShow:['Pokaż kartę kontroli','Show the card for a check','Показати картку для перевірки','Паказаць картку для праверкі','Ausweis zur Kontrolle zeigen'],
 parkHow:['Jak dostać kartę dziś','How to get the card today','Як отримати картку сьогодні','Як атрымаць картку сёння','So erhalten Sie den Ausweis heute'],
 parkFam:['Karta osoby bliskiej','Card of a person in your care','Картка близької людини','Картка блізкага чалавека','Ausweis einer betreuten Person'],
 parkNone:['W tym pokazie ta osoba nie ma jeszcze karty.','In this demo this person does not have a card yet.','У цьому показі в цієї особи ще немає картки.','У гэтым паказе ў гэтай асобы яшчэ няма карткі.','In dieser Demo hat diese Person noch keinen Ausweis.'],
 parkCtlT:['Kontrola karty parkingowej','Parking card check','Перевірка картки для паркування','Праверка карткі для паркоўкі','Kontrolle des Parkausweises'],
 parkValid:['Karta ważna w tym pokazie (DEMO). Nie uprawnia do parkowania w rzeczywistości.','The card is valid in this demo (DEMO). It does not authorise real-world parking.','Картка дійсна в цьому показі (DEMO). Вона не дає права паркуватися насправді.','Картка сапраўдная ў гэтым паказе (DEMO). Яна не дае права паркавацца ў рэальнасці.','Der Ausweis ist in dieser Demo gültig (DEMO). Er berechtigt nicht zum Parken in der Wirklichkeit.'],
 // 6 channels
 chT:['Trzy kanały ostrzegania','Three warning channels','Три канали попередження','Тры каналы папярэджання','Drei Warnkanäle'],
 chLead:['Sam mObywatel nie zastąpi systemowego ostrzegania. Sprawny system składa się z kilku niezależnych kanałów. Po alercie aplikacja pokazuje, co robić teraz, gdzie się ukryć i jak dać znać bliskim.','mObywatel alone cannot replace a national warning system. A working system uses several independent channels. After an alert, the app shows what to do now, where to take shelter and how to tell people close to you.','Сам mObywatel не замінить системного оповіщення. Працездатна система складається з кількох незалежних каналів. Після тривоги програма показує, що робити зараз, де сховатися і як повідомити близьких.','Сам mObywatel не заменіць сістэмнага апавяшчэння. Працаздольная сістэма складаецца з некалькіх незалежных каналаў. Пасля трывогі праграма паказвае, што рабіць зараз, дзе схавацца і як паведаміць блізкіх.','mObywatel allein kann ein staatliches Warnsystem nicht ersetzen. Ein funktionierendes System besteht aus mehreren unabhängigen Kanälen. Nach einer Warnung zeigt die App, was jetzt zu tun ist, wo Sie Schutz finden und wie Sie Angehörige benachrichtigen.'],
 chLaw:['Aplikacja SOiA jest zapowiadana przez MSWiA na grudzień 2026. Cell Broadcast – pełne uruchomienie w drugiej połowie 2027. Ten prototyp nie nadaje prawdziwego Cell Broadcast.','The SOiA app is announced by the Interior Ministry for December 2026. Cell Broadcast is planned to go fully live in the second half of 2027. This prototype does not send a real Cell Broadcast.','Застосунок SOiA МВС анонсує на грудень 2026. Cell Broadcast — повний запуск у другій половині 2027. Цей прототип не надсилає справжнього Cell Broadcast.','Праграму SOiA МУС анансуе на снежань 2026. Cell Broadcast — поўны запуск у другой палове 2027. Гэты прататып не адпраўляе сапраўднага Cell Broadcast.','Die SOiA-App ist vom Innenministerium für Dezember 2026 angekündigt. Cell Broadcast soll in der zweiten Hälfte 2027 vollständig starten. Dieser Prototyp sendet keinen echten Cell Broadcast.'],
 ch1:['Alert RCB (SMS) – działa już dziś','RCB alert (SMS) – already in use','Сповіщення RCB (SMS) – уже діє','Апавяшчэнне RCB (SMS) – ужо дзейнічае','RCB-Alert (SMS) – bereits in Betrieb'],
 ch2:['Aplikacja SOiA – zapowiadana na grudzień 2026','The SOiA app – announced for December 2026','Застосунок SOiA – анонсовано на грудень 2026','Праграма SOiA – анансавана на снежань 2026','SOiA-App – angekündigt für Dezember 2026'],
 ch3:['Cell Broadcast – druga połowa 2027','Cell Broadcast – second half of 2027','Cell Broadcast – друга половина 2027','Cell Broadcast – другая палова 2027','Cell Broadcast – zweite Hälfte 2027'],
 ch1s:['SMS od Rządowego Centrum Bezpieczeństwa. Można go nie usłyszeć, gdy telefon jest wyciszony albo nie ma zasięgu.','An SMS from the Government Centre for Security. It may be missed if the phone is on silent or has no signal.','SMS від урядового центру безпеки. Його можна не почути, якщо телефон у беззвучному режимі або без зв’язку.','SMS ад урадавага цэнтра бяспекі. Яго можна не пачуць, калі тэлефон у бязгучным рэжыме або без сувязі.','Eine SMS der Regierungszentrale für Sicherheit. Sie kann überhört werden, wenn das Telefon stumm oder ohne Empfang ist.'],
 ch2s:['Dobrowolna aplikacja ostrzegająca o zagrożeniu w miejscu, w którym jesteś. MSWiA planuje udostępnić ją w sklepach w grudniu 2026 r.','A voluntary app that warns about hazards where you are. The Interior Ministry plans to release it in the app stores in December 2026.','Добровільний застосунок, який попереджає про загрозу там, де ви є. МВС планує випустити його в крамницях у грудні 2026 р.','Добраахвотная праграма, якая папярэджвае пра пагрозу там, дзе вы ёсць. МУС плануе выпусціць яе ў крамах у снежні 2026 г.','Eine freiwillige App, die vor Gefahren an Ihrem Standort warnt. Das Innenministerium will sie im Dezember 2026 in den Stores veröffentlichen.'],
 ch3s:['Ostrzeżenie idzie z sieci komórkowej wprost na telefon, także wyciszony i bez internetu, bez instalacji aplikacji. Nie da się go zwykłym sposobem wyłączyć. Ten przeglądarkowy prototyp tego nie robi.','The warning is sent by the mobile network straight to the phone, even when it is on silent and offline, with no app to install. It cannot be turned off in the usual way. This browser prototype does not do that.','Попередження йде з мобільної мережі просто на телефон, навіть вимкнений звук і без інтернету, без встановлення програми. Звичайним способом його не вимкнути. Цей прототип у браузері цього не робить.','Папярэджанне ідзе з мабільнай сеткі проста на тэлефон, нават з выключаным гукам і без інтэрнэту, без усталявання праграмы. Звычайным спосабам яго не выключыць. Гэты прататып у браўзеры гэтага не робіць.','Die Warnung kommt aus dem Mobilfunknetz direkt auf das Telefon, auch bei Stummschaltung und ohne Internet, ohne App-Installation. Sie lässt sich nicht auf übliche Weise abschalten. Dieser Browser-Prototyp tut das nicht.'],
 chNow:['Co robić teraz','What to do now','Що робити зараз','Што рабіць зараз','Was jetzt zu tun ist'],
 chSim:['Pokaż, jak wygląda ten ekran po alercie (DEMO)','Show this screen as it would look after an alert (DEMO)','Показати, як виглядає цей екран після тривоги (DEMO)','Паказаць, як выглядае гэты экран пасля трывогі (DEMO)','Zeigen, wie dieser Bildschirm nach einer Warnung aussieht (DEMO)'],
 chEnd:['Zakończ pokaz alertu','End the alert demo','Завершити показ тривоги','Завяршыць паказ трывогі','Alert-Demo beenden'],
 chSafe:['Jestem bezpieczny','I am safe','Я в безпеці','Я ў бяспецы','Ich bin in Sicherheit'],
 chShel:['Gdzie się ukryć','Where to take shelter','Де сховатися','Дзе схавацца','Wo Sie Schutz finden'],
 chInstr:['1. Zachowaj spokój. 2. Wejdź do schronienia albo do pomieszczenia bez okien. 3. Zabierz dokumenty, wodę i leki. 4. Daj znać bliskim, że jesteś bezpieczny. 5. Czekaj na komunikat służb.','1. Stay calm. 2. Go to a shelter or a room without windows. 3. Take documents, water and medicine. 4. Tell people close to you that you are safe. 5. Wait for official instructions.','1. Зберігайте спокій. 2. Ідіть у укриття або в кімнату без вікон. 3. Візьміть документи, воду й ліки. 4. Повідомте близьких, що ви в безпеці. 5. Чекайте на повідомлення служб.','1. Захоўвайце спакой. 2. Ідзіце ў сховішча або ў пакой без акон. 3. Вазьміце дакументы, ваду і лекі. 4. Паведаміце блізкім, што вы ў бяспецы. 5. Чакайце паведамлення службаў.','1. Bleiben Sie ruhig. 2. Gehen Sie in ein Schutzraum oder in einen raum ohne Fenster. 3. Nehmen Sie Dokumente, Wasser und Medikamente mit. 4. Sagen Sie Angehörigen, dass Sie in Sicherheit sind. 5. Warten Sie auf amtliche Hinweise.'],
 // 3 e-PIT
 pitT:['Twój e-PIT','Your e-PIT tax return','Ваш e-PIT','Ваш e-PIT','Ihre e-PIT-Steuererklärung'],
 pitLead:['Urząd skarbowy przygotował wstępnie wypełnione zeznanie. Sprawdzasz, poprawiasz i akceptujesz albo odrzucasz. W prawdziwej usłudze robisz to w e-Urzędzie Skarbowym. Tutaj nic nie wychodzi z telefonu.','The tax office has prepared a pre-filled return. You check it, amend it and accept or reject it. In the real service this is done in the e-Tax Office. Here nothing leaves the phone.','Податкова підготувала попередньо заповнену декларацію. Ви перевіряєте, виправляєте й приймаєте або відхиляєте. У справжній послузі це робиться в e-Urzędzie Skarbowym. Тут нічого не виходить із телефона.','Падатковая падрыхтавала папярэдне запоўненую дэкларацыю. Вы правяраеце, выпраўляеце і прымаеце або адхіляеце. У сапраўднай паслузе гэта робіцца ў e-Urzędzie Skarbowym. Тут нічога не выходзіць з тэлефона.','Das Finanzamt hat eine vorausgefüllte Erklärung vorbereitet. Sie prüfen, berichtigen und nehmen sie an oder lehnen sie ab. Im echten Dienst geschieht das im e-Finanzamt. Hier verlässt nichts das Telefon.'],
 pitLaw:['Oficjalna usługa Ministerstwa Finansów nosi nazwę Twój e-PIT i jest w e-Urzędzie Skarbowym. Ten ekran jest tylko pokazem.','The official Ministry of Finance service is called Twój e-PIT and lives in the e-Tax Office. This screen is only a demo.','Офіційна послуга Міністерства фінансів називається Twój e-PIT і є в e-Urzędzie Skarbowym. Цей екран лише демонстрація.','Афіцыйная паслуга Міністэрства фінансаў называецца Twój e-PIT і ёсць у e-Urzędzie Skarbowym. Гэты экран толькі дэманстрацыя.','Der offizielle Dienst des Finanzministeriums heißt Twój e-PIT und liegt im e-Finanzamt. Dieser Bildschirm ist nur eine Demo.'],
 pitAccept:['Zaakceptuj zeznanie (DEMO)','Accept the return (DEMO)','Прийняти декларацію (DEMO)','Прыняць дэкларацыю (DEMO)','Erklärung annehmen (DEMO)'],
 pitReject:['Odrzuć – złożę sam/a','Reject – I will file it myself','Відхилити – подам самостійно','Адхіліць – падам самастойна','Ablehnen – ich gebe selbst ab'],
 pitEdit:['Popraw (DEMO)','Amend (DEMO)','Виправити (DEMO)','Выправіць (DEMO)','Berichtigen (DEMO)'],
 pitDone:['W tym pokazie zeznanie jest zaakceptowane. Nic nie poszło do urzędu.','In this demo the return is marked accepted. Nothing was sent to the tax office.','У цьому показі декларацію позначено як прийняту. Нічого не надіслано до податкової.','У гэтым паказе дэкларацыю пазначана як прынятую. Нічога не адпраўлена ў падатковую.','In dieser Demo ist die Erklärung als angenommen markiert. Nichts wurde an das Finanzamt gesendet.'],
 pitRej:['W tym pokazie zeznanie jest odrzucone. Nic nie poszło do urzędu.','In this demo the return is marked rejected. Nothing was sent to the tax office.','У цьому показі декларацію позначено як відхилену. Нічого не надіслано до податкової.','У гэтым паказе дэкларацыю пазначана як адхіленую. Нічога не адпраўлена ў падатковую.','In dieser Demo ist die Erklärung als abgelehnt markiert. Nichts wurde an das Finanzamt gesendet.'],
 pitHelp:['Pomoc bliskiej osobie','Help a person close to you','Допомога близькій людині','Дапамога блізкаму чалавеку','Einer nahestehenden Person helfen'],
 pitDraft:['Wstępnie wypełnione (DEMO)','Pre-filled (DEMO)','Попередньо заповнено (DEMO)','Папярэдне запоўнена (DEMO)','Vorausgefüllt (DEMO)'],
 // 4 state files
 stT:['Państwo składa wniosek za Ciebie','The state files the application for you','Держава подає заяву за вас','Дзяржава падае заяву за вас','Der Staat stellt den Antrag für Sie'],
 stLead:['Po zdarzeniu życiowym – narodzinach, przeprowadzce, opiece – państwo samo układa listę świadczeń, które Ci przysługują. Po jednorazowej zgodzie może złożyć wnioski. Ty tylko potwierdzasz albo odrzucasz każdy z nich.','After a life event – a birth, a move, care for a relative – the state itself builds a list of benefits you may be entitled to. After one-time consent it can file the applications. You only accept or reject each one.','Після життєвої події – народження, переїзду, догляду – держава сама складає список виплат, які вам належать. Після одноразової згоди може подати заяви. Ви лише приймаєте або відхиляєте кожну з них.','Пасля жыццёвай падзеі – нараджэння, пераезду, догляду – дзяржава сама складае спіс выплат, якія вам належаць. Пасля аднаразовай згоды можа падаць заявы. Вы толькі прымаеце або адхіляеце кожную з іх.','Nach einem Lebensereignis – Geburt, Umzug, Pflege – stellt der Staat selbst eine Liste der Leistungen zusammen, die Ihnen zustehen können. Nach einmaliger Einwilligung kann er die Anträge stellen. Sie nehmen jeden nur an oder lehnen ihn ab.'],
 stLaw:['To koncepcja wzorowana na koreańskim „Benefit Alert” (pilotaż automatycznego składania od 1.12.2026). W Polsce taki automat wymagałby zmian prawa i zgody.','This concept is modelled on Korea’s “Benefit Alert” (a pilot of automatic filing from 1 December 2026). In Poland such automation would need legal changes and consent.','Ця концепція за зразком корейського «Benefit Alert» (пілот автоматичного подання з 1.12.2026). У Польщі така автоматизація потребувала б зміни права і згоди.','Гэтая канцэпцыя паводле карэйскага «Benefit Alert» (пілот аўтаматычнай падачы з 1.12.2026). У Польшчы такая аўтаматызацыя патрабавала б змены права і згоды.','Dieses Konzept folgt dem koreanischen „Benefit Alert“ (Pilot für automatische Anträge ab 1.12.2026). In Polen bräuchte eine solche Automatisierung Gesetzesänderungen und eine Einwilligung.'],
 stConsent:['Wyrażam zgodę, żeby państwo przygotowywało wnioski za mnie (DEMO)','I consent to the state preparing applications for me (DEMO)','Даю згоду, щоб держава готувала заяви за мене (DEMO)','Даю згоду, каб дзяржава рыхтавала заявы за мяне (DEMO)','Ich willige ein, dass der Staat Anträge für mich vorbereitet (DEMO)'],
 stFile:['Złóż ten wniosek (DEMO)','File this application (DEMO)','Подати цю заяву (DEMO)','Падаць гэтую заяву (DEMO)','Diesen Antrag stellen (DEMO)'],
 stSkip:['Nie teraz','Not now','Не зараз','Не зараз','Jetzt nicht'],
 stFiled:['Złożono w tym pokazie','Filed in this demo','Подано в цьому показі','Пададзена ў гэтым паказе','In dieser Demo gestellt'],
 // 11 QES
 qesT:['Podpis kwalifikowany ważny w całej UE','Qualified electronic signature valid across the EU','Кваліфікований підпис, дійсний у всій ЄС','Кваліфікаваны подпіс, сапраўдны ва ўсім ЕС','Qualifizierte Signatur, in der ganzen EU gültig'],
 qesLead:['Projekt ustawy o europejskim portfelu tożsamości (Rada Ministrów, 17.11.2026) przewiduje bezpłatny kwalifikowany podpis elektroniczny dla osób fizycznych, z mocą podpisu własnoręcznego w Unii. To nadal projekt, nie obowiązujące prawo.','The bill on the European Digital Identity Wallet (Council of Ministers, 17 November 2026) provides for a free qualified electronic signature for natural persons, with the legal effect of a handwritten signature in the Union. It is still a bill, not binding law.','Проєкт закону про європейський гаманець цифрової ідентичності (Рада міністрів, 17.11.2026) передбачає безкоштовний кваліфікований електронний підпис для фізичних осіб, з силою власноручного підпису в Союзі. Це досі проєкт, не чинне право.','Праект закона пра еўрапейскі кашалёк лічбавай тоеснасці (Савет міністраў, 17.11.2026) прадугледжвае бясплатны кваліфікаваны электронны подпіс для фізічных асоб, з сілай уласнаручнага подпісу ў Саюзе. Гэта дасюль праект, не чыннае права.','Der Gesetzentwurf zur europäischen digitalen Brieftasche (Ministerrat, 17.11.2026) sieht eine kostenlose qualifizierte elektronische Signatur für natürliche Personen vor, mit der Wirkung einer handschriftlichen Unterschrift in der Union. Es ist noch ein Entwurf, kein geltendes Recht.'],
 qesSign:['Podpisz dokument pokazowy','Sign the sample document','Підписати показовий документ','Падпісаць паказны дакумент','Das Beispieldokument unterschreiben'],
 qesDone:['Dokument podpisany w tym pokazie (DEMO). Podpis nie ma skutku prawnego.','The document is signed in this demo (DEMO). The signature has no legal effect.','Документ підписано в цьому показі (DEMO). Підпис не має правової сили.','Дакумент падпісаны ў гэтым паказе (DEMO). Подпіс не мае прававой сілы.','Das Dokument ist in dieser Demo unterschrieben (DEMO). Die Signatur hat keine Rechtswirkung.'],
 qesNote:['W tym pokazie podpis jest kwalifikowanym podpisem unijnym (projekt z 17.11.2026).','In this demo the signature is a qualified EU signature (bill of 17 November 2026).','У цьому показі підпис є кваліфікованим підписом ЄС (проєкт від 17.11.2026).','У гэтым паказе подпіс ёсць кваліфікаваным подпісам ЕС (праект ад 17.11.2026).','In dieser Demo ist die Signatur eine qualifizierte EU-Signatur (Entwurf vom 17.11.2026).'],
 // 12 KW
 kwT:['Odpis księgi wieczystej','Land and mortgage register extract','Витяг з іпатэчнай кнігі','Выпіска з іпатэчнай кнігі','Grundbuchauszug'],
 kwLead:['W oficjalnym mObywatelu można już zamówić odpis księgi. Ten pokaz dodaje krok dalej: okazujesz gotowy odpis notariuszowi albo w banku kodem QR, bez wysyłania pliku pocztą.','In the official mObywatel app you can already order an extract. This demo adds the next step: you show the ready extract to a notary or a bank with a QR code, without emailing the file.','В офіційному mObywatel уже можна замовити витяг. Цей показ додає наступний крок: ви показуєте готовий витяг нотаріусу або в банку QR-кодом, без надсилання файлу поштою.','У афіцыйным mObywatel ужо можна замовіць выпіску. Гэты паказ дадае наступны крок: вы паказваеце гатовую выпіску натарыусу або ў банку QR-кодам, без адпраўкі файла поштай.','In der offiziellen mObywatel-App können Sie bereits einen Auszug bestellen. Diese Demo ergänzt den nächsten Schritt: Sie zeigen den fertigen Auszug einem Notar oder einer Bank per QR-Code, ohne die Datei zu mailen.'],
 kwLaw:['Zamawianie odpisu jest już usługą Ministerstwa Cyfryzacji. Okazanie kodem QR jest koncepcją tego prototypu.','Ordering an extract is already a Ministry of Digital Affairs service. Showing it with a QR code is a concept of this prototype.','Замовлення витягу вже є послугою Міністерства цифровізації. Пред’явлення QR-кодом — концепція цього прототипу.','Замова выпіскі ўжо ёсць паслугай Міністэрства лічбавізацыі. Прад’яўленне QR-кодам — канцэпцыя гэтага прататыпу.','Die Bestellung eines Auszugs ist bereits ein Dienst des Digitalministeriums. Das Vorzeigen per QR-Code ist ein Konzept dieses Prototyps.'],
 kwOrder:['Zamów odpis zwykły (DEMO, 30 zł)','Order a regular extract (DEMO, PLN 30)','Замовити звичайний витяг (DEMO, 30 zł)','Замовіць звычайную выпіску (DEMO, 30 zł)','Einfachen Auszug bestellen (DEMO, 30 zł)'],
 kwShow:['Okaż odpis notariuszowi lub w banku','Show the extract to a notary or a bank','Показати витяг нотаріусу або в банку','Паказаць выпіску натарыусу або ў банку','Auszug einem Notar oder einer Bank zeigen'],
 kwCtlT:['Weryfikacja odpisu KW','Land-register extract check','Перевірка витягу з іпатэчнай кнігі','Праверка выпіскі з іпатэчнай кнігі','Prüfung des Grundbuchauszugs'],
 // 8 diploma
 dipT:['Dyplom i uprawnienia w innym kraju UE','Diploma and qualifications in another EU country','Диплом і кваліфікації в іншій країні ЄС','Дыплом і кваліфікацыі ў іншай краіне ЕС','Diplom und Qualifikationen in einem anderen EU-Land'],
 dipLead:['Oficjalny mObywatel ma już mDyplomy w Polsce. Tutaj pokazujemy okazanie dyplomu albo uprawnienia zawodowego w innym kraju UE, z weryfikacją po drugiej stronie.','The official mObywatel app already has mDyplomy in Poland. Here we show presenting a diploma or a professional qualification in another EU country, with verification on the other side.','Офіційний mObywatel уже має mDyplomy в Польщі. Тут показуємо пред’явлення диплома або професійної кваліфікації в іншій країні ЄС, з перевіркою з іншого боку.','Афіцыйны mObywatel ужо мае mDyplomy ў Польшчы. Тут паказваем прад’яўленне дыплома або прафесійнай кваліфікацыі ў іншай краіне ЕС, з праверкай з другога боку.','Die offizielle mObywatel-App hat in Polen bereits mDyplomy. Hier zeigen wir die Vorlage eines Diploms oder einer Berufsqualifikation in einem anderen EU-Land, mit Prüfung auf der anderen Seite.'],
 dipLaw:['Pilotaże unijnego portfela (DC4EU) sprawdzały transgraniczne dyplomy. Ten ekran jest pokazem, nie uznaniem dyplomu.','EU wallet pilots (DC4EU) tested cross-border diplomas. This screen is a demo, not a recognition of a diploma.','Пілоти гаманця ЄС (DC4EU) перевіряли транскордонні дипломи. Цей екран — показ, не визнання диплома.','Пілоты кашалька ЕС (DC4EU) правяралі трансмежавыя дыпломы. Гэты экран — паказ, не прызнанне дыплома.','EU-Wallet-Piloten (DC4EU) haben grenzüberschreitende Diplome getestet. Dieser Bildschirm ist eine Demo, keine Anerkennung eines Diploms.'],
 dipShow:['Okaż dyplom w innym kraju UE','Show the diploma in another EU country','Показати диплом в іншій країні ЄС','Паказаць дыплом у іншай краіне ЕС','Diplom in einem anderen EU-Land vorzeigen'],
 dipCtlT:['Weryfikacja dyplomu (druga strona)','Diploma check (the other party)','Перевірка диплома (інша сторона)','Праверка дыплома (другі бок)','Diplomprüfung (die andere Seite)'],
 // 5 marriage
 slT:['Ślub i zmiana nazwiska','Marriage and a change of name','Шлюб і зміна прізвища','Шлюб і змена прозвішча','Eheschließung und Namensänderung'],
 slLead:['Jedno wydarzenie życiowe: USC, ewentualna zmiana nazwiska, nowy dowód i paszport, aktualizacja świadczeń. Widzisz, co już zrobione, a co jeszcze przed Tobą.','One life event: the registry office, a possible change of name, a new ID card and passport, and updated benefits. You see what is already done and what is still ahead.','Одна життєва подія: РАЦС, можлива зміна прізвища, новий документ і паспорт, оновлення виплат. Бачите, що вже зроблено, а що ще попереду.','Адна жыццёвая падзея: ЗАГС, магчымая змена прозвішча, новы дакумент і пашпарт, абнаўленне выплат. Бачыце, што ўжо зроблена, а што яшчэ наперадзе.','Ein Lebensereignis: Standesamt, mögliche Namensänderung, neuer Ausweis und Reisepass, aktualisierte Leistungen. Sie sehen, was schon erledigt ist und was noch aussteht.'],
 slLaw:['Wzór: proaktywne usługi Estonii (ślub i rozwód jako jedno wydarzenie). W Polsce część kroków nadal wymaga osobistej wizyty. To koncepcja.','Modelled on Estonia’s proactive services (marriage and divorce as a single event). In Poland some steps still require an in-person visit. This is a concept.','Зразок: проактивні послуги Естонії (шлюб і розлучення як одна подія). У Польщі частина кроків і далі потребує особистого візиту. Це концепція.','Узор: праактыўныя паслугі Эстоніі (шлюб і развод як адна падзея). У Польшчы частка крокаў і далей патрабуе асабістага візіту. Гэта канцэпцыя.','Vorbild: Estlands proaktive Dienste (Heirat und Scheidung als ein Ereignis). In Polen erfordern einige Schritte weiterhin einen persönlichen Termin. Das ist ein Konzept.'],
 slGo:['Oznacz krok jako zrobiony (DEMO)','Mark the step as done (DEMO)','Позначити крок як виконаний (DEMO)','Пазначыць крок як выкананы (DEMO)','Schritt als erledigt markieren (DEMO)'],
 slUndo:['Cofnij krok','Undo the step','Скасувати крок','Скасаваць крок','Schritt zurücknehmen'],
 // 7 locker
 boxT:['Szafka: dokument przychodzi od wystawcy','Locker: a document arrives from the issuer','Скринька: документ надходить від видавця','Скрынка: дакумент прыходзіць ад выдаўцы','Fach: ein Dokument kommt vom Aussteller'],
 boxLead:['Po zdarzeniu – ukończeniu szkoły, sprawie w ZUS, wpisie w księdze – dokument sam pojawia się w szafce, z pieczęcią wystawcy. Ty decydujesz, komu go pokazać.','After an event – finishing school, a Social Insurance matter, a land-register entry – the document appears in your locker by itself, with the issuer’s stamp. You decide who can see it.','Після події – закінчення школи, справи в ZUS, запису в книзі – документ сам з’являється в скриньці, з печаткою видавця. Ви вирішуєте, кому його показати.','Пасля падзеі – заканчэння школы, справы ў ZUS, запісу ў кнізе – дакумент сам з’яўляецца ў скрынцы, з пячаткай выдаўцы. Вы вырашаеце, каму яго паказаць.','Nach einem Ereignis – Schulabschluss, einer ZUS-Angelegenheit, einem Grundbucheintrag – erscheint das Dokument von selbst im Fach, mit dem Stempel des Ausstellers. Sie entscheiden, wem Sie es zeigen.'],
 boxLaw:['Wzór: indyjski DigiLocker, w którym urzędy i szkoły wkładają dokument do szafki obywatela. W Polsce to koncepcja.','Modelled on India’s DigiLocker, where offices and schools place a document in the citizen’s locker. In Poland this is a concept.','Зразок: індійський DigiLocker, де установи та школи кладуть документ до скриньки громадянина. У Польщі це концепція.','Узор: індыйскі DigiLocker, дзе ўстановы і школы кладуць дакумент у скрынку грамадзяніна. У Польшчы гэта канцэпцыя.','Vorbild: Indiens DigiLocker, in dem Behörden und Schulen ein Dokument in das Fach der Bürgerin oder des Bürgers legen. In Polen ist das ein Konzept.'],
 boxOpen:['Otwórz dokument','Open the document','Відкрити документ','Адкрыць дакумент','Dokument öffnen'],
 // 9 protection
 ukrT:['Ochrona czasowa i karta pobytu','Temporary protection and the residence card','Тимчасовий захист і карта побуту','Часовая ахова і карта побыту','Vorübergehender Schutz und Aufenthaltskarte'],
 ukrLead:['Oficjalny mObywatel ma cyfrowy dokument ochrony czasowej dla uprawnionych obywateli Ukrainy, ale nie ma karty pobytu. Ten pokaz wyjaśnia oba dokumenty i ścieżkę przejścia. Osoba na dokumencie jest fikcyjna i nie jest osobą w pokazie.','The official mObywatel app has a digital temporary-protection document for eligible Ukrainian citizens, but not the residence card. This demo explains both documents and the path between them. The person on the document is fictional and is not the persona in this demo.','Офіційний mObywatel має цифровий документ тимчасового захисту для правомочних громадян України, але не має карти побуту. Цей показ пояснює обидва документи і шлях між ними. Особа на документі вигадана і не є особою в показі.','Афіцыйны mObywatel мае лічбавы дакумент часовай аховы для правамоцных грамадзян Украіны, але не мае карты побыту. Гэты паказ тлумачыць абодва дакументы і шлях паміж імі. Асоба на дакуменце выдуманая і не ёсць асобай у паказе.','Die offizielle mObywatel-App hat ein digitales Dokument zum vorübergehenden Schutz für berechtigte ukrainische Staatsangehörige, aber keine Aufenthaltskarte. Diese Demo erklärt beide Dokumente und den Weg dazwischen. Die Person auf dem Dokument ist fiktiv und nicht die Persona in dieser Demo.'],
 ukrLaw:['Dokument ochrony czasowej jest w oficjalnej aplikacji. Karta pobytu pozostaje dokumentem fizycznym. Cyfrowa karta pobytu to koncepcja.','The temporary-protection document is in the official app. The residence card remains a physical document. A digital residence card is a concept.','Документ тимчасового захисту є в офіційній програмі. Карта побуту залишається фізичним документом. Цифрова карта побуту — концепція.','Дакумент часовай аховы ёсць у афіцыйнай праграме. Карта побыту застаецца фізічным дакументам. Лічбавая карта побыту — канцэпцыя.','Das Dokument zum vorübergehenden Schutz ist in der offiziellen App. Die Aufenthaltskarte bleibt ein physisches Dokument. Eine digitale Aufenthaltskarte ist ein Konzept.'],
 ukrCard:['Ścieżka do karty pobytu','The path to a residence card','Шлях до карти побуту','Шлях да карты побыту','Der Weg zur Aufenthaltskarte'],
 // 10 abroad
 abT:['Sprawy z zagranicy','Matters from abroad','Справи з-за кордону','Справы з-за мяжы','Angelegenheiten aus dem Ausland'],
 abLead:['Jesteś za granicą i musisz przedłużyć paszport, załatwić sprawę w konsulacie albo nie zgubić listu urzędowego. Ten pakiet prowadzi Cię przez te kroki. Nie budujemy dwustronnego pokazu poczty.','You are abroad and need to renew a passport, deal with a consulate or not miss an official letter. This package walks you through those steps. We do not build a two-sided post-office demo.','Ви за кордоном і мусите продовжити паспорт, залагодити справу в консульстві або не пропустити офіційного листа. Цей пакет проводить вас цими кроками. Ми не будуємо двостороннього показу пошти.','Вы за мяжой і мусіце прадоўжыць пашпарт, уладкаваць справу ў консульстве або не прапусціць афіцыйнага ліста. Гэты пакет праводзіць вас гэтымі крокамі. Мы не будуем двухбаковага паказу пошты.','Sie sind im Ausland und müssen einen Reisepass verlängern, eine Sache im Konsulat erledigen oder ein amtliches Schreiben nicht verpassen. Dieses Paket führt Sie durch diese Schritte. Wir bauen keine zweiseitige Post-Demo.'],
 abLaw:['Prawo pocztowe (art. 38 ust. 3a) już dopuszcza elektroniczne pełnomocnictwo pocztowe, jeśli operator to przewidzi w regulaminie. Ten pokaz nie imituje okienka poczty.','The Postal Law (Article 38(3a)) already allows an electronic postal power of attorney if the operator provides for it in its rules. This demo does not imitate a post-office counter.','Поштове право (ст. 38 ч. 3a) уже дозволяє електронну поштову довіреність, якщо оператор передбачає це в правилах. Цей показ не імітує віконце пошти.','Паштовае права (арт. 38 ч. 3a) ужо дапускае электронную паштовую даверанасьць, калі аператар прадугледжвае гэта ў правілах. Гэты паказ не імітуе акенца пошты.','Das Postrecht (Art. 38 Abs. 3a) lässt bereits eine elektronische postrechtliche Vollmacht zu, wenn der Betreiber sie in seinen Regeln vorsieht. Diese Demo ahmt keinen Postschalter nach.'],
 abPass:['Wniosek o paszport','Passport application','Заява на паспорт','Заява на пашпарт','Reisepassantrag'],
 abCons:['Sprawa w konsulacie','A matter at the consulate','Справа в консульстві','Справа ў консульстве','Angelegenheit im Konsulat'],
 abMail:['List urzędowy, gdy mnie nie ma','An official letter while I am away','Офіційний лист, коли мене немає','Афіцыйны ліст, калі мяне няма','Ein amtliches Schreiben, während ich abwesend bin'],
 tipMed:['Nowość: alert, gdy na Twoje dane wystawiono receptę albo wizytę – bez szczegółów zdrowia na ekranie.','New: an alert when a prescription or visit is recorded under your data – with no health details on the screen.','Нове: сповіщення, коли на ваші дані виписано рецепт або візит – без подробиць про здоров’я на екрані.','Новае: апавяшчэнне, калі на вашыя даныя выпісаны рэцэпт або візіт – без падрабязнасцей пра здароўе на экране.','Neu: ein Hinweis, wenn unter Ihren Daten ein Rezept oder Besuch erfasst wird – ohne Gesundheitsdetails auf dem Bildschirm.'],
 tipCh:['Po alercie: trzy kanały ostrzegania i „co robić teraz”.','After an alert: three warning channels and “what to do now”.','Після тривоги: три канали попередження і «що робити зараз».','Пасля трывогі: тры каналы папярэджання і «што рабіць зараз».','Nach einer Warnung: drei Warnkanäle und „was jetzt zu tun ist”.'],
 moreT:['Nowe w v35','New in v35','Нове у v35','Новае ў v35','Neu in v35']
};

function st35(){return ld('v35-state',{med:{},pit:{},consent:{},filed:{},kw:{},qes:{},slub:{},szafka:{},abroad:{},alertOn:false})}
function put35(s){sv('v35-state',s)}
function fam(){
 const k=per(),p=P(),out=[{id:k,name:who(),rel:t('you'),age:p.age}];
 if(k==='halina')out.push({id:'zofia-w',name:'Zofia Wrona',rel:t('mom'),age:84});
 if(k==='anna')out.push({id:'jan',name:'Jan Kowalski',rel:t('son'),age:8},{id:'zofia-k',name:'Zofia Kowalska',rel:t('dau'),age:3});
 return out;
}
function medEvents(){
 const k=per();
 const base=[{id:'me-'+k,who:who(),whoId:k,type:'rx',when:'28.11.2026, 09:14',issuer:'Przychodnia DEMO „Nowa” w '+city(),detail:'E-recepta (DEMO): Atorwastatyna 20 mg, 30 tabl. Kod: 4821. Lekarz: lek. Anna Nowak (DEMO).',known:k!=='kuba'}];
 if(k==='halina')base.push({id:'me-zofia',who:'Zofia Wrona',whoId:'zofia-w',type:'vis',when:'29.11.2026, 16:02',issuer:'Poradnia POZ Lublin (DEMO)',detail:'Świadczenie (DEMO): wizyta kontrolna, bez rozpoznania na tym ekranie. Placówka: POZ Lublin-Śródmieście.',known:true});
 if(k==='anna')base.push({id:'me-jan',who:'Jan Kowalski',whoId:'jan',type:'vis',when:'27.11.2026, 11:40',issuer:'Poradnia dziecięca Warszawa (DEMO)',detail:'Świadczenie (DEMO): wizyta pediatryczna. Placówka: poradnia przy SP nr 12 (DEMO).',known:true});
 if(k==='kuba')base[0].known=false;
 return base;
}
function pitData(){
 const k=per();
 const rows={
  anna:{form:'PIT-37',year:'2025',income:'84 200 zł',tax:'6 140 zł',refund:'820 zł',note:'Umowa o pracę (DEMO).'},
  piotr:{form:'PIT-36',year:'2025',income:'192 400 zł',tax:'21 050 zł',refund:'0 zł',note:'Działalność gospodarcza (DEMO). Do zapłaty: 1 240 zł.'},
  halina:{form:'PIT-37',year:'2025',income:'71 800 zł',tax:'4 960 zł',refund:'310 zł',note:'Nauczycielka, etat (DEMO).'},
  kuba:{form:'PIT-37',year:'2025',income:'18 600 zł',tax:'0 zł',refund:'240 zł',note:'Umowa zlecenie w trakcie studiów (DEMO).'}
 };
 return rows[k]||rows.anna;
}
function benefits(){
 const k=per();
 const all=[
  {id:'800',i:'👶',t:'800 plus – nowy okres',for:'anna'},
  {id:'start',i:'🎒',t:'Dobry Start 300 zł',for:'anna'},
  {id:'zlobek',i:'🧸',t:'Wniosek o żłobek / dofinansowanie',for:'anna'},
  {id:'kdr',i:'👨‍👩‍👧‍👦',t:'Aktualizacja Karty Dużej Rodziny',for:'anna'},
  {id:'opieka',i:'👵',t:'Świadczenie opiekuńcze / wytchnieniowe',for:'halina'},
  {id:'miesz',i:'🏠',t:'Dodatek mieszkaniowy po zmianie adresu',for:'piotr'},
  {id:'zus',i:'📄',t:'Zaświadczenie ZUS o niezaleganiu',for:'piotr'},
  {id:'styp',i:'🎓',t:'Stypendium socjalne – nowy semestr',for:'kuba'}
 ];
 return all.filter(x=>x.for===k||x.for==='all');
}
function slubSteps(){
 return [
  {id:'usc',i:'🏛️',t:['Zgłoszenie w USC / rezerwacja terminu','Registry office booking','Запис у РАЦС','Запіс у ЗАГС','Termin beim Standesamt']},
  {id:'name',i:'📝',t:['Decyzja o nazwisku po ślubie','Decision on the surname after marriage','Рішення про прізвище після шлюбу','Рашэнне пра прозвішча пасля шлюбу','Entscheidung über den Namen nach der Ehe']},
  {id:'dowod',i:'🆔',t:['Wniosek o nowy dowód','Application for a new ID card','Заява на новий документ','Заява на новы дакумент','Antrag auf einen neuen Ausweis']},
  {id:'pass',i:'🛂',t:['Wniosek o nowy paszport','Application for a new passport','Заява на новий паспорт','Заява на новы пашпарт','Antrag auf einen neuen Reisepass']},
  {id:'ben',i:'👶',t:['Aktualizacja 800 plus / KDR','Update of 800 plus / Large Family Card','Оновлення 800 plus / KDR','Абнаўленне 800 plus / KDR','Aktualisierung von 800 plus / KDR']}
 ];
}
function lockerItems(){
 const k=per();
 const map={
  anna:[{id:'akt',i:'🍼',t:'Akt urodzenia – Zofia Kowalska (DEMO)',from:'USC Warszawa-Mokotów',when:'22.10.2026'},{id:'zus-a',i:'📄',t:'Zaświadczenie ZUS o ubezpieczeniu (DEMO)',from:'ZUS',when:'15.11.2026'}],
  piotr:[{id:'ceidg',i:'🏢',t:'Zaświadczenie z CEIDG (DEMO)',from:'CEIDG',when:'02.11.2026'},{id:'kw-p',i:'📑',t:'Odpis KW KW1K/00012345/2 (DEMO)',from:'Sąd Rejonowy dla Krakowa-Śródmieścia',when:'20.11.2026'}],
  halina:[{id:'zus-h',i:'📄',t:'Zaświadczenie ZUS dla emerytury (DEMO)',from:'ZUS Oddział Lublin',when:'18.11.2026'},{id:'swiad',i:'🏫',t:'Świadectwo pracy – uzupełnienie (DEMO)',from:'SP nr 7 w Lublinie',when:'10.11.2026'}],
  kuba:[{id:'dip',i:'🎓',t:'Zaświadczenie o studiach (DEMO)',from:'Uniwersytet Gdański',when:'05.11.2026'},{id:'mat',i:'📜',t:'Świadectwo dojrzałości – odpis (DEMO)',from:'OKE Gdańsk',when:'12.07.2026'}]
 };
 return map[k]||map.anna;
}
function srcCard(links){return '<div class="card"><h3>🔗 '+t('src')+'</h3><p class="muted">'+links+'</p></div>'}
function lawBox(key){return '<div class="alert y v35law"><span aria-hidden="true">⚖️</span><div><b>'+t('law')+'.</b> '+t(key)+'</div></div>'}
function lead(txt){return '<p class="v35lead">'+t(txt)+' '+DEMO+'</p><p class="muted">'+t('demo')+'</p>'}

// ---------- 1. alert medyczny ----------
function pageMed(){
 const ev=medEvents();const s=st35();
 const rows=ev.map(x=>{
  const dec=s.med[x.id];
  return '<div class="card v35ev"><div class="v35hrow"><b>'+(x.type==='rx'?t('medTypeRx'):t('medTypeVis'))+'</b>'+DEMO+'</div>'
   +'<p>'+e(x.who)+' · '+e(x.when)+'</p>'
   +'<p class="muted">'+t('medAfter')+'</p>'
   +(dec?'<p class="v35ok">'+t('medSaved')+' · '+(dec==='ok'?t('medOk'):t('medBad'))+'</p>'
    :'<a class="btn" href="#/alert-medyczny/'+x.id+'">'+t('medSee')+'</a>')
   +'</div>';
 }).join('');
 shell('🩺 '+t('medT'),'<div '+lang()+'>'+lead('medLead')+lawBox('medLaw')+rows
  +'<div class="card"><h3>👪 '+t('medFam')+'</h3><p class="muted">'+fam().map(f=>e(f.name)+' ('+e(f.rel)+')').join(' · ')+'</p></div>'
  +srcCard(a(SRC.cyber,'Ministerstwo Cyfryzacji – Cyber Piątka, 31.08.2026'))+'</div>',{tab:'health'});
}
function pageMedDet(){
 const ev=medEvents().find(x=>x.id===sub())||medEvents()[0];
 const s=st35();const open=!!s.med['_open_'+ev.id];
 function unlock(){const st=st35();st.med['_open_'+ev.id]=1;put35(st);pageMedDet()}
 function decide(v){const st=st35();st.med[ev.id]=v;put35(st);toast(t('medSaved'));location.hash='#/alert-medyczny'}
 window.v35MedOpen=unlock;window.v35MedOk=()=>decide('ok');window.v35MedBad=()=>decide('bad');
 const body=open
  ?('<div class="alert b">ℹ️<div>W prawdziwej usłudze szczegóły otworzysz po zalogowaniu do IKP – nie przez PIN przy evencie. Tu pokazujemy podgląd DEMO.</div></div>'+'<div class="card"><h3>'+(ev.type==='rx'?t('medTypeRx'):t('medTypeVis'))+'</h3>'
    +'<div class="row"><span>Kogo dotyczy</span><b>'+e(ev.who)+'</b></div>'
    +'<div class="row"><span>Kiedy</span><b>'+e(ev.when)+'</b></div>'
    +'<div class="row"><span>Wystawca (DEMO)</span><b>'+e(ev.issuer)+'</b></div>'
    +'<p>'+e(ev.detail)+'</p>'
    +'<p class="muted">'+t('demo')+'</p>'
    +(s.med[ev.id]?'':'<button type="button" class="btn" onclick="v35MedOk()">'+t('medOk')+'</button><button type="button" class="btn ghost" onclick="v35MedBad()">'+t('medBad')+'</button>')
    +'</div>')
  :('<div class="card"><h3>'+(ev.type==='rx'?t('medTypeRx'):t('medTypeVis'))+'</h3><p>'+e(ev.who)+' · '+e(ev.when)+'</p><p class="muted">'+t('medAfter')+'</p><button type="button" class="btn" onclick="v35MedOpen()">'+t('medSee')+'</button></div>');
 shell('🩺 '+t('medT'),'<div '+lang()+'>'+lead('medLead')+lawBox('medLaw')+body+'<a class="btn ghost" href="#/alert-medyczny">← '+t('back')+'</a>'+srcCard(a(SRC.cyber,'MC – Cyber Piątka, 31.08.2026'))+'</div>',{tab:'health'});
}

// ---------- 2. karta parkingowa ----------
function parkFor(){
 const k=per();
 if(k==='halina')return {who:'Zofia Wrona',nr:'KP-DEMO-8421',do:'10.04.2029',rel:t('mom')};
 return null;
}
function pagePark(){
 const card=parkFor();
 const doc=card?('<div class="card v35doc"><span class="v35tag">DEMO · nie uprawnia do parkowania</span><h3>♿ '+t('parkT')+'</h3>'
  +'<p><b>'+e(card.who)+'</b><br><span class="muted">'+e(card.rel)+' · nr '+e(card.nr)+' · '+t('parkValid').split('.')[0]+'</span></p>'
  +'<div class="row"><span>Ważna do</span><b>'+e(card.do)+'</b></div>'
  +'<div class="v35qr">'+qrBox(location.origin+location.pathname+'#/karta-parkingowa-kontrola')+'</div>'
  +'<a class="btn" href="#/karta-parkingowa-kontrola">'+t('parkShow')+'</a></div>')
  :('<div class="alert b">ℹ️<div>'+t('parkNone')+'</div></div>');
 shell('♿ '+t('parkT'),'<div '+lang()+'>'+lead('parkLead')+lawBox('parkLaw')+doc
  +(per()==='halina'?'<p class="muted">👪 '+t('parkFam')+': Zofia Wrona.</p>':'')
  +'<div class="card"><h3>'+t('parkHow')+'</h3><ol class="v35ol"><li>Przygotuj prawomocne orzeczenie ze wskazaniem do karty parkingowej.</li><li>Wypełnij wniosek (nie podpisuj go w domu).</li><li>Zapłać 21 zł.</li><li>Złóż wniosek osobiście w powiatowym lub miejskim zespole orzekania – dziś bez pełnomocnika.</li><li>Odbierz kartę (do 30 dni na informację o terminie).</li></ol><p class="muted">Opis ścieżki: oficjalna karta usługi na gov.pl. Ten prototyp nie składa wniosku.</p><a class="btn sec" href="'+SRC.park+'" target="_blank" rel="noopener">gov.pl – uzyskaj kartę parkingową</a></div>'
  +srcCard(a(SRC.park,'gov.pl – uzyskaj kartę parkingową')+' · '+a(SRC.parkDoc,'info.mobywatel.gov.pl – legitymacja ON (to nie jest karta parkingowa)')+' · '+a(SRC.docs,'Wykaz dokumentów w mObywatelu'))+'</div>',{tab:'more'});
}
function pageParkCtl(){
 const card=parkFor()||{who:'—',nr:'—',do:'—',rel:''};
 shell('🛂 '+t('parkCtlT'),'<div '+lang()+'><div class="alert y">🎭<div><b>'+t('parkValid')+'</b></div></div>'
  +'<div class="card v35doc"><h3>♿ '+t('parkT')+'</h3><div class="row"><span>Osoba (DEMO)</span><b>'+e(card.who)+'</b></div><div class="row"><span>Numer</span><b>'+e(card.nr)+'</b></div><div class="row"><span>Ważna do</span><b>'+e(card.do)+'</b></div><p class="v35ok">✓ '+t('parkValid')+'</p></div>'
  +'<a class="btn ghost" href="#/karta-parkingowa">← '+t('back')+'</a>'+srcCard(a(SRC.park,'gov.pl – uzyskaj kartę parkingową'))+'</div>',{tab:'more'});
}

// ---------- 6. trzy kanały ----------
function pageCh(){
 const on=!!st35().alertOn;
 window.v35Alert=function(v){const s=st35();s.alertOn=!!v;put35(s);pageCh()};
 const now=on?('<div class="v35siren" role="alert"><b>🚨 '+t('chNow')+' (DEMO)</b><p>'+t('chInstr')+'</p>'
  +'<div class="v35two"><a class="btn" href="#/schronienie">🛡️ '+t('chShel')+'</a><a class="btn sec" href="#/bezpieczenstwo">✅ '+t('chSafe')+'</a></div>'
  +'<button type="button" class="btn ghost" onclick="v35Alert(false)">'+t('chEnd')+'</button></div>'):'';
 shell('📢 '+t('chT'),'<div '+lang()+'>'+lead('chLead')+lawBox('chLaw')+now
  +'<div class="card"><h3>1. '+t('ch1')+'</h3><p>'+t('ch1s')+'</p></div>'
  +'<div class="card"><h3>2. '+t('ch2')+'</h3><p>'+t('ch2s')+'</p></div>'
  +'<div class="card"><h3>3. '+t('ch3')+'</h3><p>'+t('ch3s')+'</p></div>'
  +(on?'':'<button type="button" class="btn v35big" onclick="v35Alert(true)">'+t('chSim')+'</button>')
  +'<div class="v35two"><a class="btn ghost" href="#/bezpieczenstwo">🛡️ '+t('chSafe')+' / '+t('chNow')+'</a><a class="btn ghost" href="#/alerts">🔔 Alerty</a></div>'
  +srcCard(a(SRC.mswia,'MSWiA, 14.10.2026 – list intencyjny w sprawie Cell Broadcast i aplikacja SOiA'))+'</div>',{tab:'security'});
}

// ---------- 3. e-PIT ----------
function pagePit(){
 const d=pitData();const s=st35();const st=s.pit[per()]||'draft';
 window.v35Pit=function(v){const x=st35();x.pit[per()]=v;put35(x);toast(t('medSaved'));pagePit()};
 const status=st==='ok'?t('pitDone'):st==='no'?t('pitRej'):t('pitDraft');
 const help=per()==='halina'?('<div class="card"><h3>👪 '+t('pitHelp')+'</h3><p>Zofia Wrona (mama, 84 lata) – wstępnie wypełniony PIT-37 (DEMO): emerytura 28 800 zł, nadpłata 190 zł. W prawdziwej usłudze pomoc wymaga upoważnienia. Tu nic nie wysyłamy.</p><p class="muted">'+t('demo')+'</p></div>'):'';
 shell('📄 '+t('pitT'),'<div '+lang()+'>'+lead('pitLead')+lawBox('pitLaw')
  +'<div class="card"><h3>'+e(d.form)+' za '+e(d.year)+'</h3>'
  +'<div class="row"><span>Podatnik (DEMO)</span><b>'+e(who())+'</b></div>'
  +'<div class="row"><span>Przychód</span><b>'+e(d.income)+'</b></div>'
  +'<div class="row"><span>Należny podatek</span><b>'+e(d.tax)+'</b></div>'
  +'<div class="row"><span>Zwrot / dopłata</span><b>'+e(d.refund)+'</b></div>'
  +'<p class="muted">'+e(d.note)+'</p>'
  +'<p><b>'+status+'</b></p>'
  +(st==='draft'?'<button type="button" class="btn" onclick="v35Pit(\'ok\')">'+t('pitAccept')+'</button><button type="button" class="btn ghost" onclick="v35Pit(\'no\')">'+t('pitReject')+'</button>':'<button type="button" class="btn ghost" onclick="v35Pit(\'draft\')">'+t('pitEdit')+'</button>')
  +'</div>'+help
  +srcCard(a(SRC.epit,'podatki.gov.pl – Twój e-PIT')+' · '+a(SRC.epitGov,'Ministerstwo Finansów – rozliczenie PIT'))+'</div>',{tab:'more'});
}

// ---------- 4. państwo składa ----------
function pageState(){
 const s=st35();const on=!!s.consent[per()];const list=benefits();
 window.v35Cons=function(v){const x=st35();x.consent[per()]=!!v;put35(x);pageState()};
 window.v35File=function(id){const x=st35();x.filed[per()+':'+id]='ok';put35(x);toast(t('stFiled'));pageState()};
 window.v35Skip=function(id){const x=st35();x.filed[per()+':'+id]='no';put35(x);pageState()};
 const rows=list.map(b=>{
  const st=s.filed[per()+':'+b.id];
  return '<div class="card"><h3>'+b.i+' '+e(b.t)+'</h3>'
   +(st==='ok'?'<p class="v35ok">'+t('stFiled')+'</p>':st==='no'?'<p class="muted">'+t('stSkip')+'</p>':(on?'<button type="button" class="btn" onclick="v35File(\''+b.id+'\')">'+t('stFile')+'</button> <button type="button" class="btn ghost" onclick="v35Skip(\''+b.id+'\')">'+t('stSkip')+'</button>':'<p class="muted">'+t('stConsent')+'</p>'))
   +'</div>';
 }).join('');
 shell('🏛️ '+t('stT'),'<div '+lang()+'>'+lead('stLead')+lawBox('stLaw')
  +'<label class="chk v35chk"><input type="checkbox" '+(on?'checked':'')+' onchange="v35Cons(this.checked)"> '+t('stConsent')+'</label>'
  +rows
  +srcCard(a(SRC.korea,'korea.kr – Benefit Alert, pilotaż automatycznego składania od 1.12.2026'))+'</div>',{tab:'more'});
}

// ---------- 11. podpis UE ----------
function pageQes(){
 const signed=!!st35().qes[per()];
 window.v35Qes=function(){eidSign('Umowa najmu (DEMO) – podpis kwalifikowany UE, projekt z 17.11.2026',()=>{const s=st35();s.qes[per()]=1;put35(s);toast(t('qesDone'));pageQes()})}
 const letter='<div class="card v35letter" lang="pl" data-v32skip="1"><h3>Umowa najmu – wzór pokazowy (DEMO)</h3><p>Zawarta w miejscowości '+e(city())+' pomiędzy <b>'+e(who())+'</b> (najemcą) a „Lokal DEMO sp. z o.o.” (wynajmującym) na czas oznaczony od 1.12.2026 do 30.11.2027, przedmiot: lokal mieszkalny przy '+e(P().addr||'adresie DEMO')+', czynsz 2 400 zł miesięcznie. To nie jest prawdziwa umowa i nie wywołuje skutków prawnych.</p></div>';
 shell('✍️ '+t('qesT'),'<div '+lang()+'>'+lead('qesLead')+letter
  +(signed?'<div class="alert g">✅<div>'+t('qesDone')+'</div></div>':'<button type="button" class="btn" onclick="v35Qes()">'+t('qesSign')+'</button>')
  +'<a class="btn ghost" href="#/portfel-unijny">🇪🇺 Portfel unijny a mObywatel</a>'
  +srcCard(a(SRC.eudi,'MC, 17.11.2026 – projekt ustawy o EPTC')+' · '+a(SRC.premier,'Kancelaria Premiera, 17.11.2026'))+'</div>',{tab:'more'});
}

// ---------- 12. KW ----------
function pageKw(){
 const s=st35();const has=!!s.kw[per()];
 const nr=per()==='piotr'?'KW1K/00012345/2':'WA1M/00154678/3';
 window.v35Kw=function(){pin(t('kwT'),()=>{const x=st35();x.kw[per()]=1;put35(x);toast(t('medSaved'));pageKw()})}
 shell('📑 '+t('kwT'),'<div '+lang()+'>'+lead('kwLead')+lawBox('kwLaw')
  +'<div class="card"><h3>Twoja księga (DEMO)</h3><div class="row"><span>Numer KW</span><b>'+nr+'</b></div><div class="row"><span>Dział I-O</span><b>lokal mieszkalny, '+e(city())+'</b></div><div class="row"><span>Dział II</span><b>'+e(who())+' – własność (DEMO)</b></div></div>'
  +(has?'<a class="btn" href="#/ksiega-wieczysta-okaz">'+t('kwShow')+'</a>':'<button type="button" class="btn" onclick="v35Kw()">'+t('kwOrder')+'</button>')
  +srcCard(a(SRC.kw,'MC – księgi wieczyste w mObywatelu'))+'</div>',{tab:'more'});
}
function pageKwShow(){
 const nr=per()==='piotr'?'KW1K/00012345/2':'WA1M/00154678/3';
 shell('📑 '+t('kwCtlT'),'<div '+lang()+'><div class="alert y">🎭<div>To odpis demonstracyjny. Nie ma mocy dokumentu sądowego.</div></div>'
  +'<div class="card v35doc"><h3>Odpis zwykły KW (DEMO)</h3><div class="row"><span>Kw</span><b>'+nr+'</b></div><div class="row"><span>Właściciel</span><b>'+e(who())+'</b></div><div class="v35qr">'+qrBox(location.origin+location.pathname+'#/ksiega-wieczysta-okaz')+'</div><p class="muted">Notariusz albo bank skanuje ten kod. W prawdziwej usłudze odpis ma moc, jeśli da się go zweryfikować w bazie ksiąg.</p></div>'
  +'<a class="btn ghost" href="#/ksiega-wieczysta">← '+t('back')+'</a>'+srcCard(a(SRC.kw,'MC – księgi wieczyste w mObywatelu'))+'</div>',{tab:'more'});
}

// ---------- 8. dyplom UE ----------
function dipOf(){
 const k=per();
 if(k==='kuba')return {t:'Zaświadczenie o studiach (DEMO)',school:'Uniwersytet Gdański',field:'informatyka, I rok'};
 if(k==='halina')return {t:'Dyplom ukończenia studiów (DEMO)',school:'UMCS Lublin',field:'filologia polska, magister'};
 if(k==='piotr')return {t:'Kwalifikacja zawodowa (DEMO)',school:'uprawnienia transportowe',field:'przewóz rzeczy (DEMO)'};
 return {t:'Dyplom ukończenia studiów (DEMO)',school:'Uniwersytet Warszawski',field:'zarządzanie, licencjat'};
}
function pageDip(){
 const d=dipOf();
 shell('🎓 '+t('dipT'),'<div '+lang()+'>'+lead('dipLead')+lawBox('dipLaw')
  +'<div class="card v35doc"><h3>'+e(d.t)+'</h3><div class="row"><span>Osoba</span><b>'+e(who())+'</b></div><div class="row"><span>Wystawca</span><b>'+e(d.school)+'</b></div><div class="row"><span>Kierunek / zakres</span><b>'+e(d.field)+'</b></div>'
  +'<div class="v35qr">'+qrBox(location.origin+location.pathname+'#/dyplom-ue-weryfikacja')+'</div>'
  +'<a class="btn" href="#/dyplom-ue-weryfikacja">'+t('dipShow')+'</a></div>'
  +srcCard(a(SRC.dc4eu,'DC4EU – pilotaż EUDI, dyplomy i kwalifikacje')+' · '+a(SRC.docs,'info.mobywatel.gov.pl – mDyplomy w Polsce'))+'</div>',{tab:'more'});
}
function pageDipV(){
 const d=dipOf();
 shell('🎓 '+t('dipCtlT'),'<div '+lang()+'><div class="alert y">🎭<div>Weryfikacja demonstracyjna. To nie jest uznanie dyplomu w innym państwie.</div></div>'
  +'<div class="card"><h3>'+e(d.t)+'</h3><div class="row"><span>Osoba</span><b>'+e(who())+'</b></div><div class="row"><span>Wystawca</span><b>'+e(d.school)+'</b></div><div class="row"><span>Zakres</span><b>'+e(d.field)+'</b></div><p class="v35ok">✓ Dokument zgodny z pokazem (DEMO).</p></div>'
  +'<a class="btn ghost" href="#/dyplom-ue">← '+t('back')+'</a>'+srcCard(a(SRC.dc4eu,'DC4EU'))+'</div>',{tab:'more'});
}

// ---------- 5. ślub ----------
function pageSlub(){
 const s=st35();const done=s.slub[per()]||{};
 window.v35Sl=function(id,v){const x=st35();x.slub[per()]=x.slub[per()]||{};x.slub[per()][id]=v;put35(x);pageSlub()};
 const steps=slubSteps().map(st=>{
  const ok=!!done[st.id];const lab=st.t[LI[L()]]||st.t[0];
  return '<div class="card"><h3>'+st.i+' '+e(lab)+'</h3>'
   +(ok?'<p class="v35ok">'+t('slGo').replace(' (DEMO)','')+'</p><button type="button" class="btn ghost" onclick="v35Sl(\''+st.id+'\',0)">'+t('slUndo')+'</button>'
    :'<button type="button" class="btn" onclick="v35Sl(\''+st.id+'\',1)">'+t('slGo')+'</button>')
   +'</div>';
 }).join('');
 shell('💒 '+t('slT'),'<div '+lang()+'>'+lead('slLead')+lawBox('slLaw')+steps
  +srcCard(a(SRC.ee,'RIA Estonia – proactive government services (marriage, divorce)'))+'</div>',{tab:'more'});
}

// ---------- 7. szafka ----------
function pageBox(){
 const items=lockerItems();
 const rows=items.map(x=>'<a class="row link" href="#/szafka/'+x.id+'"><span>'+x.i+' '+e(x.t)+'<br><span class="muted">'+e(x.from)+' · '+e(x.when)+'</span></span><b>›</b></a>').join('');
 shell('🗄️ '+t('boxT'),'<div '+lang()+'>'+lead('boxLead')+lawBox('boxLaw')+'<div class="card"><h3>'+t('boxT')+'</h3>'+rows+'</div>'
  +srcCard(a(SRC.locker,'DigiLocker (Indie)'))+'</div>',{tab:'more'});
}
function pageBoxDoc(){
 const it=lockerItems().find(x=>x.id===sub())||lockerItems()[0];
 shell('🗄️ '+t('boxOpen'),'<div '+lang()+'><div class="card v35doc"><span class="v35tag">DEMO · wystawca: '+e(it.from)+'</span><h3>'+e(it.t)+'</h3>'
  +'<div class="row"><span>Dla</span><b>'+e(who())+'</b></div><div class="row"><span>Data</span><b>'+e(it.when)+'</b></div>'
  +'<p class="muted">Dokument pojawił się w szafce po zdarzeniu po stronie wystawcy. Ty decydujesz, komu go pokazać. '+t('demo')+'</p>'
  +'<a class="btn" href="#/udostepnij">'+t('open')+' – Pokaż tylko to, co trzeba</a></div>'
  +'<a class="btn ghost" href="#/szafka">← '+t('back')+'</a></div>',{tab:'more'});
}

// ---------- 9. ochrona czasowa ----------
function pageUkr(){
 shell('🇺🇦 '+t('ukrT'),'<div '+lang()+'>'+lead('ukrLead')+lawBox('ukrLaw')
  +'<div class="card v35doc"><span class="v35tag">DEMO · osoba fikcyjna, nie jest osobą w pokazie</span><h3>Документ про тимчасовий захист / Dokument ochrony czasowej</h3>'
  +'<div class="row"><span>Osoba (DEMO)</span><b>Olena Bondarenko</b></div>'
  +'<div class="row"><span>Data urodzenia</span><b>12.03.1994</b></div>'
  +'<div class="row"><span>Obywatelstwo</span><b>Ukraina</b></div>'
  +'<div class="row"><span>PESEL (DEMO)</span><b>94031212345</b></div>'
  +'<p class="muted">Cyfrowy dokument ochrony czasowej istnieje w oficjalnym mObywatelu dla uprawnionych osób, które przekroczyły granicę po 24.02.2022.</p></div>'
  +'<div class="card"><h3>'+t('ukrCard')+'</h3><p>Karta pobytu (w tym tzw. karta CUKR) jest dziś dokumentem fizycznym, odbieranym osobiście po uzyskaniu tytułu pobytowego. Ten prototyp pokazuje tylko ścieżkę informacyjną, bez składania wniosku.</p>'
  +'<ol class="v35ol"><li>Sprawdź, czy przysługuje Ci karta z adnotacją o ochronie czasowej (CUKR) albo inny typ karty pobytu.</li><li>Złóż wniosek w urzędzie / przez MOS, zgodnie z komunikatem UDSC.</li><li>Odbierz kartę osobiście.</li><li>Koncepcja: po odbiorze karta mogłaby pojawić się też w aplikacji, obok dokumentu ochrony czasowej.</li></ol>'
  +'<a class="btn sec" href="'+SRC.cukr+'" target="_blank" rel="noopener">UDSC – procedura karty pobytu CUKR</a></div>'
  +srcCard(a(SRC.docs,'info.mobywatel.gov.pl – dokumenty, w tym ochrona czasowa')+' · '+a(SRC.cukr,'UDSC – karta pobytu CUKR'))+'</div>',{tab:'more'});
}

// ---------- 10. z zagranicy ----------
function pageAb(){
 const s=st35();const st=s.abroad[per()]||{};
 window.v35Ab=function(id){const x=st35();x.abroad[per()]=x.abroad[per()]||{};x.abroad[per()][id]=1;put35(x);toast(t('medSaved'));pageAb()};
 const items=[
  ['pass',t('abPass'),'Wniosek o paszport składasz w konsulacie albo umawiasz wizytę. Ten pokaz tylko oznacza, że przerobiłaś albo przerobiłeś kroki. Nic nie zostaje wysłane.'],
  ['cons',t('abCons'),'Konsulat w kraju, w którym przebywasz (DEMO: Berlin). Możesz zgłosić utratę dokumentu albo prosić o zaświadczenie. To nie jest prawdziwe zgłoszenie.'],
  ['mail',t('abMail'),'List urzędowy może przyjść, gdy Cię nie ma. Prawo pocztowe (art. 38 ust. 3a) dopuszcza elektroniczne pełnomocnictwo pocztowe, jeśli operator to przewidzi. Ten prototyp nie pokazuje okienka poczty.']
 ];
 const rows=items.map(([id,title,txt])=>'<div class="card"><h3>'+title+'</h3><p>'+txt+'</p>'
  +(st[id]?'<p class="v35ok">'+t('medSaved')+'</p>':'<button type="button" class="btn" onclick="v35Ab(\''+id+'\')">'+t('slGo')+'</button>')
  +'</div>').join('');
 shell('✈️ '+t('abT'),'<div '+lang()+'>'+lead('abLead')+lawBox('abLaw')+rows
  +srcCard(a(SRC.poczta,'Prawo pocztowe, art. 38 ust. 3a – elektroniczne pełnomocnictwo pocztowe'))+'</div>',{tab:'more'});
}

// ---------- wstawki ----------
const TILES=[
 ['🩺',t=>t('medT'),'#/alert-medyczny','alert medyczny recepta wizyta cyber piątka zdrowie pe sel wyłudzenie'],
 ['♿',t=>t('parkT'),'#/karta-parkingowa','karta parkingowa niepełnosprawność koperta orzeczenie senior opiekun'],
 ['📢',t=>t('chT'),'#/kanaly-alertow','cell broadcast soia rcb alert ostrzeganie alarm schron'],
 ['📄',t=>t('pitT'),'#/twoj-e-pit','twój e-pit pit zeznanie podatek urząd skarbowy zwrot'],
 ['🏛️',t=>t('stT'),'#/panstwo-sklada','świadczenie wniosek państwo zgoda 800 plus benefit alert'],
 ['✍️',t=>t('qesT'),'#/podpis-ue','podpis kwalifikowany unia eidas portfel umowa'],
 ['📑',t=>t('kwT'),'#/ksiega-wieczysta','księga wieczysta odpis notariusz bank nieruchomość'],
 ['🎓',t=>t('dipT'),'#/dyplom-ue','dyplom kwalifikacje studia unia dc4eu'],
 ['💒',t=>t('slT'),'#/slub','ślub małżeństwo nazwisko usc dowód paszport'],
 ['🗄️',t=>t('boxT'),'#/szafka','szafka dokument wystawca digilocker zaświadczenie'],
 ['🇺🇦',t=>t('ukrT'),'#/ochrona-czasowa','ochrona czasowa karta pobytu ukraina cukr pe sel'],
 ['✈️',t=>t('abT'),'#/z-zagranicy','zagranica paszport konsulat list poczta']
];

function injectHome(sc){
 const hero=sc.querySelector('#v31hero');if(!hero)return;
 const ev=medEvents()[0];const s=st35();
 const unread=ev&&!s.med[ev.id];
 let box=hero.querySelector('#v35home');
 const key=L()+(unread?'u':'r')+per();
 if(!box||box.dataset.k!==key){
  if(box)box.remove();
  const alert=unread?'<a class="v35ban" href="#/alert-medyczny" '+lang()+'><b>🩺 '+t('medHome')+'</b><small>'+t('medHomeSub')+' · DEMO</small></a>':'';
  hero.insertAdjacentHTML('afterbegin','<div id="v35home" data-k="'+key+'">'+alert+'</div>');
 }
 const short=hero.querySelector('.v31short');
 if(short){
  const sk=L();
  const olds=[...short.querySelectorAll('a[data-v35s]')];
  if(olds.length!==3||olds.some(a=>a.dataset.k!==sk)){
   olds.forEach(a=>a.remove());
   [['#/twoj-e-pit','📄',t('pitT')],['#/kanaly-alertow','📢',t('chT')],['#/karta-parkingowa','♿',t('parkT')]].forEach(([href,ic,lab])=>{
    const a=document.createElement('a');a.href=href;a.setAttribute('data-v35s','1');a.dataset.k=sk;if(L()!=='pl')a.lang=L();
    a.innerHTML='<b>'+ic+'</b>'+e(lab);short.appendChild(a);
   });
  }
 }
 const mb=sc.querySelector('#v31more .v31mb');
 if(mb){
  let el=mb.querySelector('#v35matter');
  if(!unread){if(el)el.remove()}
  else{
   const k2=L()+(ev&&ev.id||'');
   if(!el||el.dataset.k!==k2){
    if(el)el.remove();
    mb.insertAdjacentHTML('afterbegin','<a id="v35matter" data-k="'+k2+'" class="alert r" href="#/alert-medyczny" '+lang()+' style="text-decoration:none;color:inherit">🩺<div><b>'+t('medHome')+'</b><br><span class="muted">'+t('medHomeSub')+' · DEMO</span></div></a>');
   }
  }
 }
}
function injectBezp(sc){
 if(sc.querySelector('#v35bezp')){const el=sc.querySelector('#v35bezp');if(el.dataset.k===L())return;el.remove()}
 const h='<a id="v35bezp" data-k="'+L()+'" class="v33entry dark" href="#/kanaly-alertow" '+lang()+'><b>📢 '+t('chT')+'</b><small>'+t('ch2')+' · '+t('ch3')+' · DEMO</small></a>';
 sc.insertAdjacentHTML('afterbegin',h);
}
function injectAlerts(sc){
 if(sc.querySelector('#v35al')){const el=sc.querySelector('#v35al');if(el.dataset.k===L())return;el.remove()}
 sc.insertAdjacentHTML('afterbegin','<a id="v35al" data-k="'+L()+'" class="v33entry dark" href="#/kanaly-alertow" '+lang()+'><b>📢 '+t('chT')+'</b><small>'+t('chLaw')+'</small></a>');
}
function injectEu(sc){
 if(sc.querySelector('#v35eu')){const el=sc.querySelector('#v35eu');if(el.dataset.k===L())return;el.remove()}
 sc.insertAdjacentHTML('beforeend','<div id="v35eu" data-k="'+L()+'" class="card" '+lang()+'><h3>✍️ '+t('qesT')+'</h3><p>'+t('qesLead')+'</p><a class="btn" href="#/podpis-ue">'+t('qesSign')+'</a></div>');
}
function injectFam(sc){
 if(sc.querySelector('#v35fam')){const el=sc.querySelector('#v35fam');if(el.dataset.k===L()+per())return;el.remove()}
 const park=parkFor();
 const bits=[];
 if(park)bits.push('<a class="row link" href="#/karta-parkingowa"><span>♿ '+t('parkFam')+': '+e(park.who)+'</span><b>›</b></a>');
 bits.push('<a class="row link" href="#/alert-medyczny"><span>🩺 '+t('medFam')+'</span><b>›</b></a>');
 if(per()==='halina')bits.push('<a class="row link" href="#/twoj-e-pit"><span>📄 '+t('pitHelp')+'</span><b>›</b></a>');
 sc.insertAdjacentHTML('afterbegin','<div id="v35fam" data-k="'+L()+per()+'" class="card" '+lang()+'><h3>🆕 '+t('moreT')+'</h3>'+bits.join('')+'</div>');
}
function injectMore(){
 const more=document.getElementById('v19more');if(!more||more.querySelector('[data-v35tile]'))return;
 const groups=[
  [/Zdrow|Health|Здоров|Gesund/,'#/alert-medyczny','🩺',t('medT')],
  [/Kryzys|Crisis|Криз|Krise|Bezpiecz|Security/,'#/kanaly-alertow','📢',t('chT')],
  [/Płat|Pieniądz|Money|Pay|Грош|Грош|Geld|Podat/,'#/twoj-e-pit','📄',t('pitT')],
  [/Dokument|Dane|Prawo|Document|Право|Dokument/,'#/podpis-ue','✍️',t('qesT')]
 ];
 groups.forEach(([re,href,i,lab])=>{
  const g=[...more.querySelectorAll('.v19g')].find(d=>re.test((d.querySelector('summary')||{}).textContent||''));
  const grid=g&&g.querySelector('.grid');if(!grid||grid.querySelector('[data-v35="'+href+'"]'))return;
  grid.insertAdjacentHTML('afterbegin','<button type="button" class="tile" data-v35tile="1" data-v35="'+href+'" onclick="location.hash=\''+href+'\'"><b>'+i+'</b>'+e(lab)+'</button>');
  const n=g.querySelector('summary .muted');if(n)n.textContent=String(grid.querySelectorAll('.tile').length);
 });
}
function injectGuide(sc){
 if(top()!=='guide'||sc.querySelector('#v35guide'))return;
 const list=TILES.slice(0,8).map(x=>'<a class="row link" href="'+x[2]+'"><span>'+x[0]+' '+x[1](t)+'</span><b>›</b></a>').join('');
 sc.insertAdjacentHTML('beforeend','<div id="v35guide" class="card" '+lang()+'><h3>🆕 '+t('moreT')+'</h3>'+list+'</div>');
}
function injectTips(){
 document.querySelectorAll('.v31panel .v31tips').forEach(ol=>{
  let li=ol.querySelector('.v35tip');const key=L();
  if(li&&li.dataset.k===key)return;if(li)li.remove();
  const n=ol.querySelectorAll('li').length+1;
  ol.insertAdjacentHTML('beforeend','<li class="v35tip" data-k="'+key+'" '+lang()+'><span>'+n+'</span><div>'+e(t('tipMed'))+' <a href="#/alert-medyczny">'+e(t('medT'))+' ›</a> · <a href="#/kanaly-alertow">'+e(t('chT'))+' ›</a></div></li>');
 });
}
function injectSide(){
 const j=document.querySelector('.side ul.jump');if(!j||document.getElementById('v35side'))return;
 j.insertAdjacentHTML('afterbegin','<li class="sep" id="v35side">Nowe w v35</li>'
  +'<li><a href="#/alert-medyczny">🩺 Alert o zdarzeniu medycznym (DEMO)</a></li>'
  +'<li><a href="#/karta-parkingowa">♿ Karta parkingowa ON (DEMO)</a></li>'
  +'<li><a href="#/kanaly-alertow">📢 Trzy kanały ostrzegania (DEMO)</a></li>'
  +'<li><a href="#/twoj-e-pit">📄 Twój e-PIT (DEMO)</a></li>'
  +'<li><a href="#/panstwo-sklada">🏛️ Państwo składa wniosek (DEMO)</a></li>'
  +'<li><a href="#/podpis-ue">✍️ Podpis kwalifikowany UE (DEMO)</a></li>'
  +'<li><a href="#/ksiega-wieczysta">📑 Odpis księgi wieczystej (DEMO)</a></li>'
  +'<li><a href="#/dyplom-ue">🎓 Dyplom w innym kraju UE (DEMO)</a></li>'
  +'<li><a href="#/slub">💒 Ślub i zmiana nazwiska (DEMO)</a></li>'
  +'<li><a href="#/szafka">🗄️ Szafka dokumentów (DEMO)</a></li>'
  +'<li><a href="#/ochrona-czasowa">🇺🇦 Ochrona czasowa i karta pobytu (DEMO)</a></li>'
  +'<li><a href="#/z-zagranicy">✈️ Sprawy z zagranicy (DEMO)</a></li>');
}
function inject(){
 const sc=app&&app.querySelector('.scroll');if(!sc)return;const p=top();
 try{if(p==='home')injectHome(sc)}catch(_){}
 try{if(p==='bezpieczenstwo'||p==='jestem-bezpieczny')injectBezp(sc)}catch(_){}
 try{if(p==='alerts')injectAlerts(sc)}catch(_){}
 try{if(p==='portfel-unijny'||p==='eudi-ustawa')injectEu(sc)}catch(_){}
 try{if(p==='family')injectFam(sc)}catch(_){}
 try{injectMore()}catch(_){}
 try{injectGuide(sc)}catch(_){}
 try{injectTips()}catch(_){}
 try{injectSide()}catch(_){}
}

// eidSign: dopisek o podpisie unijnym, bez psucia istniejącego okna
const _eid=typeof eidSign==='function'?eidSign:null;
if(_eid){eidSign=function(what,cb){const r=_eid.apply(this,arguments);setTimeout(()=>{const sh=document.querySelector('.modal .sheet')||document.querySelector('.modal');if(!sh||sh.querySelector('#v35qes'))return;
 sh.insertAdjacentHTML('beforeend','<p id="v35qes" class="muted" '+lang()+'>'+t('qesNote')+' <a href="#/podpis-ue" onclick="closeModal()">'+t('qesT')+' ›</a></p>');},50);return r};try{window.eidSign=eidSign}catch(_){}}

// katalog i asystent
try{if(typeof ALL!=='undefined'&&ALL.push)ALL.push(
 ['🩺','Alert o zdarzeniu medycznym','#/alert-medyczny','alert medyczny recepta wizyta świadczenie cyber piątka zdrowie PESEL wyłudzenie powiadomienie'],
 ['♿','Karta parkingowa osoby z niepełnosprawnością','#/karta-parkingowa','karta parkingowa koperta niepełnosprawność orzeczenie senior opiekun'],
 ['📢','Trzy kanały ostrzegania','#/kanaly-alertow','cell broadcast soia rcb alert alarm schron ostrzeganie grudzień 2026'],
 ['📄','Twój e-PIT','#/twoj-e-pit','e-pit pit zeznanie podatek urząd skarbowy zwrot rozliczenie'],
 ['🏛️','Państwo składa wniosek za Ciebie','#/panstwo-sklada','świadczenie wniosek zgoda 800 plus benefit alert państwo'],
 ['✍️','Podpis kwalifikowany ważny w całej UE','#/podpis-ue','podpis kwalifikowany unia eidas portfel umowa eptc'],
 ['📑','Odpis księgi wieczystej','#/ksiega-wieczysta','księga wieczysta odpis notariusz bank nieruchomość kw'],
 ['🎓','Dyplom w innym kraju UE','#/dyplom-ue','dyplom kwalifikacje studia unia dc4eu mdyplomy'],
 ['💒','Ślub i zmiana nazwiska','#/slub','ślub małżeństwo nazwisko usc dowód paszport'],
 ['🗄️','Szafka dokumentów od wystawcy','#/szafka','szafka dokument wystawca digilocker zaświadczenie dyplom'],
 ['🇺🇦','Ochrona czasowa i karta pobytu','#/ochrona-czasowa','ochrona czasowa karta pobytu ukraina cukr cudzoziemiec'],
 ['✈️','Sprawy z zagranicy','#/z-zagranicy','zagranica paszport konsulat list poczta']
)}catch(_){}
try{if(typeof INT!=='undefined'&&INT.unshift)INT.unshift(
 [/alert medycz|zdarzenie medyczne|recepta na moje dane|wizyta na moje dane/i,'#/alert-medyczny','Dostaniesz sygnał, gdy na Twoje dane wystawią receptę albo wizytę. W powiadomieniu nie ma szczegółów zdrowia. To projekt MC (Cyber Piątka), pokaz DEMO.'],
 [/karta parkingowa|koperta parking/i,'#/karta-parkingowa','Pokażę koncepcję cyfrowej karty parkingowej. Dziś wniosek składa się osobiście – to zaznaczamy uczciwie.'],
 [/cell broadcast|soia|trzy kanały|kanały ostrzeg/i,'#/kanaly-alertow','Pokażę trzy kanały: SMS RCB, aplikację SOiA (grudzień 2026) i Cell Broadcast (druga połowa 2027).'],
 [/e-pit|twój epit|zeznanie podatk|rozliczenie pit/i,'#/twoj-e-pit','Pokażę wstępnie wypełnione zeznanie. W tym pokazie nic nie idzie do urzędu.'],
 [/państwo składa|świadczenia za mnie|wniosek za mnie/i,'#/panstwo-sklada','Po zgodzie państwo może przygotować wnioski o świadczenia. To koncepcja, wzór z Korei.'],
 [/podpis kwalifikowan|podpis unijn|podpisz umowę/i,'#/podpis-ue','Projekt z 17.11.2026 przewiduje bezpłatny podpis kwalifikowany ważny w UE. To nadal projekt ustawy.'],
 [/księg[ai] wieczyst|odpis kw/i,'#/ksiega-wieczysta','Zamówisz odpis w pokazie i okażesz go notariuszowi kodem QR.'],
 [/dyplom w (innym kraju|unii)|kwalifikacj/i,'#/dyplom-ue','Pokażę okazanie dyplomu w innym kraju UE, z weryfikacją po drugiej stronie.'],
 [/ślub|małżeństw|zmiana nazwiska/i,'#/slub','Przeprowadzę Cię przez ślub jako jedno wydarzenie: USC, nazwisko, nowy dowód i paszport.'],
 [/szafka dokument|dokument od wystawcy|digilocker/i,'#/szafka','Dokument sam pojawia się w szafce od wystawcy. Ty decydujesz, komu go pokazać.'],
 [/ochrona czasowa|karta pobytu|cukr/i,'#/ochrona-czasowa','Pokażę dokument ochrony czasowej (osoba fikcyjna) i ścieżkę do karty pobytu.'],
 [/z zagranicy|w konsulacie|paszport za granic/i,'#/z-zagranicy','Paszport, konsulat i list urzędowy, gdy jesteś za granicą.']
)}catch(_){}
try{if(typeof GUIDE!=='undefined'&&GUIDE.push)GUIDE.push(['🆕','Nowe sprawy (v35)',[['Alert o zdarzeniu medycznym','#/alert-medyczny'],['Karta parkingowa ON','#/karta-parkingowa'],['Trzy kanały ostrzegania','#/kanaly-alertow'],['Twój e-PIT','#/twoj-e-pit'],['Państwo składa wniosek','#/panstwo-sklada'],['Ślub i zmiana nazwiska','#/slub'],['Sprawy z zagranicy','#/z-zagranicy']]])}catch(_){}

const R={
 'alert-medyczny':()=>sub()?pageMedDet():pageMed(),
 'zdarzenie-medyczne':()=>sub()?pageMedDet():pageMed(),
 'karta-parkingowa':pagePark,
 'karta-parkingowa-kontrola':pageParkCtl,
 'kanaly-alertow':pageCh,
 'trzy-kanaly':pageCh,
 'twoj-e-pit':pagePit,
 'e-pit':pagePit,
 'panstwo-sklada':pageState,
 'swiadczenia-za-ciebie':pageState,
 'podpis-ue':pageQes,
 'ksiega-wieczysta':pageKw,
 'ksiega-wieczysta-okaz':pageKwShow,
 'dyplom-ue':pageDip,
 'dyplom-ue-weryfikacja':pageDipV,
 'slub':pageSlub,
 'malzenstwo':pageSlub,
 'szafka':()=>sub()?pageBoxDoc():pageBox(),
 'ochrona-czasowa':pageUkr,
 'karta-pobytu':pageUkr,
 'z-zagranicy':pageAb,
 'sprawy-zagranica':pageAb
};
const _r=route;
route=function(){const p=top();if(R[p]){try{clearInterval(threatT)}catch(_){}try{clearInterval(camT)}catch(_){}try{clearInterval(window.v30T)}catch(_){}try{clearInterval(window.v33T)}catch(_){}const o=R[p]();try{inject()}catch(_){}return o}
 const out=_r.apply(this,arguments);try{inject()}catch(_){}return out};
window.route=route;onhashchange=route;
let busy=false;if(typeof app!=='undefined'&&app)new MutationObserver(()=>{if(busy)return;busy=true;try{inject()}catch(_){}finally{busy=false}}).observe(app,{childList:true,subtree:true});
addEventListener('resize',()=>setTimeout(()=>{try{injectTips();injectSide()}catch(_){}},200));

const css=document.createElement('style');css.textContent=`
.v35lead{font-size:1.02em;line-height:1.45;margin:0 0 8px}
.v35law{margin:0 0 12px}.v35law>div{min-width:0;flex:1;overflow-wrap:anywhere}.v35law b{overflow-wrap:normal;white-space:normal}
.v35hrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.v35ev .btn,.v35doc .btn{margin-top:8px}
.v35ok{color:#0c6b44;font-weight:700}
.v35qr{max-width:220px;margin:10px auto}body.senior .v35qr{max-width:260px}
.v35qr svg{width:100%;height:auto;display:block;background:#fff}
.v35tag{display:inline-block;background:#fff3cd;border:1px solid #e6c35c;border-radius:20px;padding:3px 10px;font-size:.75em;font-weight:800;margin-bottom:8px}
.v35ol{padding-left:1.2em;line-height:1.5}body.senior .v35ol{font-size:1.1em}
.v35two{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.v35two .btn{flex:1 1 140px}
.v35big{width:100%;white-space:normal}
.v35chk{display:block;margin:0 0 12px;padding:12px;border:1.5px solid #d6dbe6;border-radius:14px}
.v35letter{background:#fffdf6}
.v35ban{display:flex;flex-direction:column;gap:2px;background:linear-gradient(135deg,#7a1f2b,#c41e3a);color:#fff;border-radius:16px;padding:14px 16px;text-decoration:none;margin:0 0 10px;font-weight:800}
.v35ban small{font-weight:600;opacity:.95;line-height:1.35}
.v35row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:0 0 12px}
.v35row a{display:block;background:#fff;border:1.5px solid #d6dbe6;border-radius:14px;padding:10px 8px;text-align:center;text-decoration:none;color:var(--txt);font-weight:700;font-size:.78em;line-height:1.25;overflow-wrap:anywhere}
body.senior .v35row{grid-template-columns:1fr}
body.senior .v35row a{font-size:1em;padding:14px 10px}
@media(max-width:420px){.v35row{grid-template-columns:1fr}.v35two .btn{flex:1 1 100%}}
.v35siren{background:#7a1f2b;color:#fff;border-radius:16px;padding:14px 16px;margin:0 0 12px}
.v35siren .btn{margin:6px 4px 0 0}
.v35doc h3{overflow-wrap:anywhere}
#v35guide a,#v35fam a{overflow-wrap:anywhere}
`;document.head.appendChild(css);
try{injectSide();injectTips();inject()}catch(_){}
[80,400,1200].forEach(ms=>setTimeout(()=>{try{inject()}catch(_){}},ms));
})();
