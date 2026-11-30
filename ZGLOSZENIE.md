# Zgłoszenie – mObywatel 3.0 (teksty do wklejenia w formularz)

Stan na 30.11.2026 (dzień terminu – formularz przyjmuje zgłoszenia do końca dnia czasu polskiego). **Do przejrzenia i wysłania przez Tomasza – nic nie zostało wysłane automatycznie.** Liczby znaków liczone jak w formularzu (długość tekstu w JavaScript).

Link do prototypu (działa bez logowania, sprawdzone w czystym profilu przeglądarki bez ciasteczek): https://tomaszkrawczyk-cmd.github.io/mobywatel-koncepcja/

Dodatkowy link (repozytorium): https://github.com/tomaszkrawczyk-cmd/mobywatel-koncepcja

## Wartości formularza (mobywatel.ai → „Zgłoś pomysł”)

| Pole | Wartość |
|---|---|
| Imię i nazwisko lub nazwa zespołu * | Tomasz Krawczyk |
| E-mail * | tomaszkrawczyk@supplemental.pl |
| Miejscowość | Warszawa |
| Zgłaszam jako | Osoba prywatna |
| Tytuł koncepcji * | mObywatel 3.0 – asystent, który doprowadza sprawę do końca (58 znaków) |
| Opis * | tekst z sekcji „Pole: Opis” (4000 / 4000 znaków, minimum 30) |
| Link do klikalnego prototypu * | https://tomaszkrawczyk-cmd.github.io/mobywatel-koncepcja/ |
| Dodatkowy link | propozycja: https://github.com/tomaszkrawczyk-cmd/mobywatel-koncepcja (albo link do filmu, jeśli powstanie – organizator dopuszcza film jako dodatkowy link) |
| Polskie modele i technologie | tekst z sekcji „Pole: Polskie modele i technologie” (1418 znaków) |
| Strona www | propozycja: https://supplemental.pl (strona autora); alternatywa: przewodnik z 2-minutową wycieczką w aplikacji https://tomaszkrawczyk-cmd.github.io/mobywatel-koncepcja/#/guide |

### Zgody (decyzja Tomasza – zaznacza sam w formularzu)

1. **Wymagana (*)**: „Akceptuję zasady mObywatel Challenge i zgadzam się na wykorzystanie podanych danych do kontaktu w sprawie zgłoszenia.” – bez niej formularz nie przyjmie zgłoszenia. Według zasad: organizator ogląda i ocenia koncepcję; imię i nazwisko, e-mail i miejscowość służą tylko do kontaktu w sprawie zgłoszenia i organizacji prezentacji w Sejmie, nie do marketingu; prawa autorskie zostają przy autorze.
2. **Opcjonalna**: „Zgadzam się na publikację tytułu koncepcji, linku i mojego imienia i nazwiska (lub nazwy zespołu), jeśli koncepcja zostanie wyróżniona.” – rekomendacja: zaznaczyć (wyróżnienie = prezentacja w Sejmie), ale to decyzja Tomasza.

Przed wysłaniem: otworzyć link prototypu w oknie prywatnym (wymóg organizatora); prototyp musi działać bez logowania do ogłoszenia wyników – nie zmieniać adresu ani nie wyłączać GitHub Pages.

## Pole: Tytuł

mObywatel 3.0 – asystent, który doprowadza sprawę do końca

## Pole: Opis (4000 znaków, limit 4000)

Problem: sprawy urzędowe są rozproszone, a człowiek nie wie, od czego zacząć. Dostaje pismo i nie rozumie terminu, gubi portfel i nie wie, co zastrzec, opiekuje się mamą lub dzieckiem i loguje się w wielu miejscach. Szczególnie dla seniorów, rodziców, opiekunów i osób, które boją się urzędu.

Rozwiązanie: piszesz albo mówisz, co chcesz załatwić, a aplikacja prowadzi sprawę do końca: wyjaśnia, liczy termin z podstawą prawną, przygotowuje pismo i prosi o potwierdzenie. Nic nie wysyła bez Twojej zgody. Pokaz na czterech fikcyjnych osobach (mama trójki dzieci, przedsiębiorca, opiekunka mamy, student) – każda ma inny start, terminy i sprawy. To koncepcja DEMO na fikcyjnych danych, działa w przeglądarce bez logowania.

Co działa lepiej niż prototyp referencyjny Janusza Cieszyńskiego (tam w przeglądarce rozmowy to przygotowane scenariusze):
1. Prawdziwy asystent bez płatnego API: Gemma (Cloudflare Workers AI) → reguły w telefonie → polski Bielik 1.5B w przeglądarce, offline, z jawną zgodą na pobranie. Widać, który model odpowiada i dokąd trafia pytanie; pytania o zdrowie wymagają potwierdzenia przed wysłaniem.
2. Cztery sprawy od początku do końca: pismo z urzędu (termin przesunięty na dzień roboczy, szkic odpowiedzi), zgubiony portfel (zastrzeżenie dokumentów i kart, 828 828 828), kończący się lek, przeprowadzka krok po kroku.
3. Tryb seniora: jeden przełącznik na samej górze każdego ekranu, „Wyłącz” w tym samym miejscu, duże litery i przyciski, czytanie na głos, prosty język. Do tego „Wnuk uczy babcię” i ściąga do wydruku.
4. Konta rodzinne: dokumenty i sprawy dzieci, upoważnienia, opieka nad rodzicem, karta rowerowa dziecka, przycisk „Jestem bezpieczny” dla bliskich.
5. Pięć języków jednym dotknięciem: polski, angielski, ukraiński, białoruski i niemiecki.
6. Prywatność: pokazujesz tylko to, co trzeba (np. „pełnoletni: TAK” zamiast daty urodzenia), „Kto pyta o moje dane?”, rejestr odpytań, cofanie zgody. „Druga strona”: osobny ekran firmy (wypożyczalnia) sprawdza kod bez serwera.
7. Mój profil życiowy: zapisany tylko w tym telefonie (nie trafia do serwera ani modelu AI), a asystent buduje z niego listę spraw do pilnowania.
8. Dokument bez zasięgu: kontrola offline z hologramem, zegarem na żywo i kodem QR podpisanym w przeglądarce, Plan B i symulacja braku sieci. Weryfikator „Prawdziwy czy podróbka?” chroni przed fałszywym mObywatelem.
9. Bezpieczeństwo w jednym miejscu: alerty, tryb alarmowy offline, instrukcje w wersji dla seniora, schrony (PSP), Cichy SOS, 112 tekstem, „Zgłoś oszustwo” (SMS 8080, CERT Polska, bank, policja), „Potwierdź umowę w mObywatelu”, szkolenia wGotowości.
10. Przypomnienia i terminy: OC, dowód, przegląd, recepty; „Czy aplikacja jest gotowa?”, „Kupiłem lub sprzedałem auto – co dalej?”, stan dokumentów, które „nie znikną”.
11. Moje zdrowie: udostępnienie lekarzowi na 24 h z cofnięciem i historią dostępu, karta ratunkowa. AI nie diagnozuje.
12. Wpływ obywatela: Sejm, uwagi do przepisów, petycje, „Zamrażarka”; e-głosowanie wyłącznie jako oznaczony pilotaż.
13. Nowa warstwa (30.11.2026): alert medyczny (projekt MC „Cyber Piątka”; bez nazwy leku, szczegóły po PIN), karta parkingowa ON (wymaga zmiany prawa), trzy kanały ostrzegania (SMS RCB, SOiA od grudnia 2026, Cell Broadcast w II poł. 2027), Twój e-PIT, państwo składa wniosek po zgodzie, bezpłatny podpis kwalifikowany UE (projekt z 17.11.2026), odpis KW u notariusza, dyplom w innym kraju UE, ślub i zmiana nazwiska, szafka dokumentów od wystawcy, ochrona czasowa i karta pobytu (osoba fikcyjna), sprawy z zagranicy. DEMO ze źródłami, w 5 językach i trybie seniora.

Dla jury: na komputerze telefon z panelem „Co sprawdzić” i listą ekranów obok, a w aplikacji wyszukiwarka wszystkich usług według sytuacji życiowych. Prototyp przechodzi automatyczny test 282 ekranów w trybie zwykłym i seniora, na telefonie i komputerze, w 5 językach. Uczciwie o granicach: część funkcji wymaga zmian prawa lub umów, kody QR i zgłoszenia są demonstracyjne (DEMO), nic nie trafia do urzędu.

## Pole: Polskie modele i technologie (1418 znaków)

Bielik (SpeakLeash): Bielik 1.5B v3 Instruct działa w całości w przeglądarce (transformers.js z Hugging Face, WebGPU albo WASM, społecznościowa konwersja ONNX q4, ok. 1,1 GB, pobierana dopiero po zapowiedzi z możliwością odmowy). Pytania nie wychodzą wtedy z urządzenia, bez kosztów i bez serwera. Test na telefonie Ulefone Armor 28 Ultra (Chrome, WebGPU): ok. 1,5 tokena/s, odpowiedzi po polsku lokalnie.
Bielik 11B v3 i PLLuM 12B (CYFRAGOVPL): gotowe profile w ustawieniach asystenta – z własnym kluczem (router Hugging Face) albo z własnym serwerem zgodnym z API OpenAI (np. Ollama, vLLM). Klucz zostaje tylko w przeglądarce.
Łańcuch asystenta: Gemma (otwarte wagi, darmowy plan Cloudflare Workers AI przez nasz pośrednik – Cloudflare Worker) → reguły w telefonie → Bielik w przeglądarce. Bez płatnego API. Przy każdej odpowiedzi widać, który model odpowiedział i dokąd trafiło pytanie.
Polskie dane publiczne na żywo, bez klucza: API Sejmu (posiedzenia, ELI – akty prawne), KRS Otwarte API (Ministerstwo Sprawiedliwości), Biała lista VAT (Ministerstwo Finansów). Odesłania do polskich usług: CERT Polska (SMS 8080, incydent.cert.pl), „Gdzie się ukryć” PSP, info.mobywatel.gov.pl.
Koncepcyjnie (opis, bez integracji): basal (modele decyzyjne Remigiusza Kinasa na bazie Bielika) do rozpoznawania intencji i Zeccer (polska sieć punktów druku) do drukowania pism. Prototyp nie jest powiązany z autorami tych rozwiązań.

## Test końcowy (30.11.2026, po v35, wersja na żywo z GitHub Pages)

- Headless Chrome (Playwright), adres z `?bielik=0`, każdy przebieg w nowym, pustym profilu (bez ciasteczek i logowania – odpowiednik okna prywatnego; strona nie ustawia żadnych ciasteczek).
- 282 trasy (`#/…`) zebrane z kodu (app.js, v3–v35.js, index.html) i z linków na ekranach, w tym 12 nowych spraw z v35.
- Macierz: telefon 390×844 i komputer 1440×900 × tryb zwykły i tryb seniora (PL) oraz EN, UK, BE, DE na telefonie (zwykły) i komputerze (senior) – 12 przebiegów, 3384 ekrany, 0 pustych ekranów, 0 poziomych przepełnień na 390 px.
- Błędy: jedyny błąd strony to znany `#/ballot` bez identyfikatora głosowania (wejście tylko z listy głosowań z id) – 1 na przebieg. W jednym przebiegu (mobile-senior, PL) przejściowy 503 przy ładowaniu `v9.js` podczas wdrażania; kolejny przebieg bez tego błędu. Gemma (Cloudflare Worker `mobywatel-asystent`) odpowiada z github.io (POST ping → 200, „ok”).
- Formularza konkursowego nie wysłano – tekst opisu (4000 znaków) czeka na zatwierdzenie Tomasza.
- Ręczne kliknięcia: przełącznik trybu seniora na górze (Włącz → „Wyłącz” w tym samym miejscu → wyłączenie), wybór języka w oknie przy pierwszym wejściu i z przycisku 🌐 – PL, EN, UK, BE, DE bez błędów.

## Prototyp referencyjny → Nasza wersja

Porównanie dotyczy założeń prototypu referencyjnego opisanych na mobywatel.ai (wersja w przeglądarce: sprawy załatwiane rozmową, rozmowy to przygotowane scenariusze). Nie oceniamy każdego ekranu – pokazujemy, co dodajemy.

| Obszar | Prototyp referencyjny | Nasza wersja |
|---|---|---|
| Sposób załatwiania spraw | Rozmowa z asystentem | Rozmowa albo klasyczne ekrany – do wyboru; każda akcja wymaga potwierdzenia |
| Asystent w przeglądarce | Przygotowane scenariusze | Scenariusze + wyszukiwanie rozmyte offline; opcjonalnie prawdziwy model z jawną nazwą, gotowy na Bielika / PLLuM |
| Różni użytkownicy | Pokaz na przykładowych sprawach | Cztery osoby z różnymi ekranami startowymi, terminami i sprawami (rodzic, przedsiębiorca, opiekunka seniorki, student) |
| Dostępność | – | Tryb seniora, czytanie na głos, wysoki kontrast, prosty język, katalog wg sytuacji życiowych |
| Prywatność | – | Rejestr „kto sprawdzał moje dane”, udostępnianie tylko potrzebnego zakresu (np. „18+”), dostęp lekarza na 24 h z cofnięciem |
| Bezpieczeństwo | – | Zastrzeżenie dokumentów zgodne z usługą „Zastrzeż dokument”, „Potwierdź umowę w mObywatelu”, Cichy SOS, 112 tekstem |
| Wpływ obywatela | – | Sejm na żywo, uwagi do przepisów, petycje, „Zamrażarka”, e-głosowanie jako oznaczony pilotaż z zabezpieczeniami |
| Tryb seniora | – | Jeden przełącznik na samej górze każdego ekranu, „Wyłącz” w tym samym miejscu (v34), „Wnuk uczy babcię” (v29) |
| Rodzina | – | Konta rodzinne: dokumenty i sprawy dzieci, upoważnienia, „Jestem bezpieczny” dla bliskich (v33) |
| Języki | – | PL, EN, UK, BE, DE – wybór jednym dotknięciem (v32) |
| Druga strona | – | Ekran firmy (wypożyczalnia, `#/wypozyczalnia`) sprawdza kod potwierdzenia bez serwera (v31) |
| Bez zasięgu | – | `#/offline`, `#/kontrola` – hologram, zegar na żywo, QR podpisany ECDSA w przeglądarce, Plan B (v33) |

(„–” oznacza obszar, którego nie porównywaliśmy szczegółowo.)

Autor: Tomasz Krawczyk, Supplemental.

### v19
Pogrupowane „Więcej” z wyszukiwarką; jedna nazwa „Asystent” i „Pełnomocnik”; Gemma domyślnie z rezerwą reguły → Bielik offline; duży mikrofon uruchamiający sprawy; tryb seniora na starcie; „Kto sprawdzał moje dane?” (dane DEMO, zgłoszenie nieuprawnionego dostępu); potwierdzenie PIN-em/biometrią (DEMO); „Przeprowadzam się” krok po kroku; przerwane zgłoszenie w czacie można wznowić lub porzucić.

## v21: „Prawdziwy czy podróbka?” – ochrona przed fałszywym mObywatelem

Problem jest realny: w 2026 r. CBZC zatrzymało sprzedawców fałszywej aplikacji, którą mogło kupić ponad 3000 osób (20.02.2026), a 27.10.2026 kolejne 21 osób, w tym 13 nieletnich. Nieletni używają podróbek i przerobionych grafik, żeby kupić alkohol. Ministerstwo Cyfryzacji przypomina, że za podrabianie dokumentu albo używanie podrobionego grozi kara od 3 miesięcy do 5 lat (art. 270 § 1 k.k.), a najpewniejsza weryfikacja to kod QR.

Co dodaje koncepcja (wszystko DEMO, numery spraw zaczynają się od `DEMO-`):
- `#/podrobki` – centrum: kafel na Start i w Dokumentach, osobna grupa „Ochrona przed podróbkami” w „Więcej”.
- `#/sprawdz-dokument` – weryfikator z kodem QR i jednorazowym kodem 6-cyfrowym, który wygasa po 120 s; **selektywne ujawnianie** (tylko „pełnoletni TAK/NIE”, imię i zdjęcie albo pełne dane); dane znikają po czasie.
- `#/pokaz-dokument` – żywy znak bezpieczeństwa: zegar z sekundami, kolor i „słowo minuty” liczone z godziny, fala od dotyku, hologram reagujący na przechylenie; ostrzeżenie, że zrzut ekranu ani nagranie nie są dokumentem.
- `#/jak-rozpoznac/{sklep|policja|senior}` – poradnik dla trzech grup odbiorców i porównanie „prawdziwy / podejrzany”.
- `#/zglos-podrobke` – formularz zgłoszenia (SYMULACJA, nic nie jest wysyłane) z odesłaniem do incydent.cert.pl i na policję.
- Notka prawna „Udostępnianie dokumentu komuś innemu to przestępstwo”, napisana ostrożnie i ze źródłami (art. 270, 269b, 275 k.k., art. 304 k.p.k.).
- Reguły asystenta w telefonie odpowiadają na pytania typu „jak sprawdzić, czy mObywatel jest prawdziwy”. Kolejność Gemma → reguły → Bielik zostaje bez zmian.

Źródła: gov.pl/web/cyfryzacja (kod-qr--skuteczna-metoda-weryfikacji-mdowodu, mdowod--jak-dziala…, falszowanie-dokumentow-tozsamosci-to-powazne-przestepstwo), cbzc.policja.gov.pl (aktualności 831 i 1048), skierniewice.policja.gov.pl, rmf24.pl.

## v22: „Zgłoś oszustwo” – CERT Polska, bank, policja w jednym miejscu

Ludzie nie wiedzą, gdzie zgłosić oszustwo. Oficjalne kanały są różne dla różnych sytuacji: SMS przekazuje się na **8080** (CERT Polska, bezpłatnie, w oryginalnej formie, maks. 3 zgłoszenia na 4 godziny), strony i e-maile zgłasza się na **incydent.cert.pl** albo cert@cert.pl, a gdy chodzi o pieniądze – najpierw **bank**, potem **policja**, i zastrzeżenie **PESEL**. CERT prowadzi Listę Ostrzeżeń (cert.pl/lista-ostrzezen, hole.cert.pl, test na lista.cert.pl).

Co dodaje koncepcja (aplikacja sama nic nie wysyła, numery to `DEMO-CERT-…`):
- `#/zglos-oszustwo` – centrum z 6 kategoriami: dziwny SMS, fałszywa strona lub link, telefon „z banku/policji” (spoofing), fałszywy mObywatel lub dokument (łączy się z v21 `#/zglos-podrobke`), fałszywa inwestycja (lista KNF), oszustwo w sklepie, OLX lub mediach społecznościowych.
- `#/zglos-oszustwo/{sms|www|call|doc|inv|shop}` – prowadzony formularz: zbiera tylko potrzebne pola, usuwa z opisu PESEL, numery kont i kart, e-maile i kody, pokazuje podgląd DEMO i **prawdziwe** przyciski: `sms:8080` z wklejoną treścią, incydent.cert.pl z kopiowaniem tekstu, `tel:112`, wskazówkę „zadzwoń do banku numerem z karty”.
- `#/sprawdz-link` – wskazówki z samego adresu (podszywanie się pod markę, nietypowa domena, darmowy hosting, punycode) z wyraźnym zastrzeżeniem, że to **nie werdykt**, oraz wyjaśnienie, jak działa Lista Ostrzeżeń CERT.
- `#/po-oszustwie` – lista kroków z odhaczaniem: bank i zastrzeżenie karty (zasada D+1 według Rzecznika Finansowego), zastrzeżenie PESEL, zmiana haseł, usunięcie aplikacji do zdalnego dostępu, CERT, policja, ostrzeżenie bliskich.
- Wejścia: Bezpieczeństwo, grupa „Ochrona przed podróbkami i oszustwami” w „Więcej”, wyszukiwarka, przyciski podpowiedzi i reguły asystenta („dostałem dziwnego SMS-a”, „jak zgłosić oszustwo”, „straciłem pieniądze”). Kolejność Gemma → reguły → Bielik bez zmian.

Źródła: gov.pl/web/baza-wiedzy (zgłoś SMS do CERT), cert.pl/lista-ostrzezen, wiedza.cert.pl, cbzc.policja.gov.pl (Zgłoś cyberoszustwo), rf.gov.pl, gov.pl (Zastrzeż PESEL), knf.gov.pl.

## v23: „Moje dokumenty nie znikną” i „Kto pyta o moje dane?”

Ludzie skarżą się, że dokument znika z mObywatela bez wyjaśnienia. Ministerstwo Cyfryzacji opisuje realne powody: aktywacja na nowym telefonie unieważnia certyfikat na starym, certyfikat mDowodu jest ważny rok, a do 5.08.2026 trzeba było się zalogować, żeby certyfikaty dokumentów odświeżyły się same. Osobno jest zastrzeżenie dokumentu (System Dokumenty Zastrzeżone) i zawieszenie e-dowodu na 14 dni. Czego MC nie napisało wprost (ciche kasowanie kafelka przy zmianie danych w rejestrze, jedna liczba godzin offline), prototyp nie podaje jako faktu.

Druga sprawa: zanim usługa dostanie dane, człowiek ma widzieć kto pyta, o co i po co, i móc oddać mniej. Rozporządzenie (UE) 2024/1183 mówi, że korzystanie z europejskiego portfela jest dobrowolne (art. 5a ust. 15), a część usług ma go przyjąć tylko na życzenie użytkownika (art. 5f). Strona ufająca nie żąda innych danych niż zgłoszone (art. 5b ust. 3). W portfelu jest historia udostępnień (art. 5a ust. 4 lit. d).

Co dodaje koncepcja (DEMO, nic nie jest wysyłane):
- `#/zdrowie-dokumentow` i `#/stan-dokumentu/{id}` – stan dokumentu (aktywny / wymaga odświeżenia / wygasa wkrótce / zastrzeżony / usunięty z urządzenia), data odświeżenia, kopia offline, przyczyny i duże kroki w trybie seniora. „Przywróć” jest symulacją. Anna widzi dokumenty dzieci.
- `#/raport-problemu` – raport techniczny bez danych osobowych, z prawdziwą infolinią +48 42 253 54 74 i adresem mobywatel-pomoc@coi.gov.pl (otwierane dopiero po dotknięciu).
- `#/kto-pyta` i `#/zadanie/{sklep|bank|hotel|przychodnia}` – karta żądania, pola potrzebne i nadmiarowe (zamiast daty urodzenia: „pełnoletni: tak”; zamiast adresu: miasto). Odmowa albo udostępnienie zapisuje się w rejestrze z v19 (`#/privacy`), zgodę można cofnąć. Okazanie przy ladzie prowadzi do weryfikatora QR z v21 (`#/sprawdz-dokument`), bez drugiej kopii tamtego ekranu.
- `#/prawa-portfela` – skrót praw ze źródłami.
- Mały wskaźnik na starcie: „Dokumenty: wszystko w porządku” albo „wymaga uwagi”. Reguły asystenta prowadzą do tych ekranów. Kolejność Gemma → reguły → Bielik bez zmian.

Źródła: gov.pl/web/cyfryzacja (aktualizacja certyfikatów do 5.08.2026, certyfikat ważny rok, zgubiony telefon, pomoc COI, Zastrzeż dokument), regulamin aplikacji mObywatel, info.mobywatel.gov.pl/kontakt, EUR-Lex 32024R1183, digital-strategy.ec.europa.eu (factpage portfela, Q&A, standardy i pulpit prywatności), gov.pl – europejski portfel w mObywatelu.

## v24: Bielik na telefonie – WebGPU w Chrome na Androidzie i „Użyj Bielika mimo wszystko”

Na telefonach bez WebGPU Bielik działa na procesorze (WASM) i nie zalicza testu szybkości (16 tokenów w 4 s), więc odpowiada Gemma. v24 mówi to wprost i daje dwa wyjścia:
- **Karta „Bielik na tym urządzeniu”** w ustawieniach asystenta (`#/ai`) i linia pod kartą statusu AI: silnik (WebGPU albo WASM/CPU), stan WebGPU (`navigator.gpu`, `requestAdapter()`), zmierzona szybkość (np. „16 tokenów w 5 s ≈ 3,2 tok/s · próg 4 s”).
- **Instrukcja krok po kroku** (gdy WebGPU brak albo adapter = null): `chrome://flags` → wyszukaj „WebGPU” → „Unsafe WebGPU Support” = Enabled (oraz „WebGPU Developer Features”, jeśli jest) → Relaunch → otwórz prototyp z `?bielik=1` (model jest w pamięci przeglądarki, nie pobiera się ponownie). Są przyciski kopiowania `chrome://flags`, adresu flagi i adresu z `?bielik=1` oraz uczciwa uwaga, że strona nie może sama zmienić ustawień przeglądarki. Źródło: Chrome for Developers – WebGPU Troubleshooting oraz „What's New in WebGPU (Chrome 121)”.
- **„Użyj Bielika mimo wszystko”** (localStorage `mob24_bielik_force` albo `?bielik=force`): pomija próg testu szybkości, odpowiada Bielik z limitem 90 s zamiast 20 s, w czacie jest widoczne ostrzeżenie „odpowiedzi wolniejsze” z przyciskiem „Wyłącz”. Gdy Bielik zawiedzie: Gemma (ze zwykłą zgodą na wysyłkę), potem reguły w telefonie, z komunikatem. Gdy ustawienie jest wyłączone, kolejność Gemma → reguły → Bielik i zgoda lub odliczanie przed pobraniem pozostają bez zmian.

## v25–v35 w skrócie

- v25: „Gdzie trafia moje pytanie?” (`#/gdzie-trafia`) i „Pismo krótko i konkretnie” (`#/pismo-krotko`).
- v26: „Kupiłem lub sprzedałem auto – co dalej?” (`#/auto-co-dalej`), „Czy aplikacja jest gotowa?” (`#/gotowosc`).
- v27: „Gdzie się ukryć PL” – punkty schronienia PSP (`#/schronienie`), serwis zewnętrzny otwierany na żądanie.
- v28: szkolenia wGotowości (`#/wgotowosci`, zapis DEMO) i „Czy portfel unijny zastąpi mObywatela?” (`#/portfel-unijny`), „Potwierdź tylko wiek”.
- v29: karta rowerowa dziecka (`#/karta-rowerowa`, quiz, podgląd) i „Wnuk uczy babcię” (`#/razem-uczymy`, ściąga do wydruku).
- v30: „Pokaż tylko to, co trzeba” (`#/udostepnij`) i „Mój profil życiowy” (`#/moj-profil`) – dane tylko w telefonie.
- v31: tryb pokazu dla jury (telefon + panel „Co sprawdzić”, `?pokaz=0` wyłącza), nowy start ze stosem dokumentów, pasek „Co chcesz załatwić?”, druga strona firmy.
- v32: pięć języków (PL, EN, UK, BE, DE), nic nie jest zwinięte.
- v33: dokument bez zasięgu (`#/offline`, `#/kontrola`) i Bezpieczeństwo w jednym miejscu (`#/bezpieczenstwo`) z „Jestem bezpieczny”.
- v34: tryb seniora na samej górze, przejrzysty ekran startowy.
- v35 (30.11.2026): 12 nowych spraw – alert medyczny (`#/alert-medyczny`, projekt MC „Cyber Piątka”), karta parkingowa ON (`#/karta-parkingowa`, dziś wniosek tylko osobiście), trzy kanały ostrzegania (`#/kanaly-alertow`: SMS RCB, SOiA – grudzień 2026, Cell Broadcast – 2. połowa 2027), Twój e-PIT (`#/twoj-e-pit`), państwo składa wniosek (`#/panstwo-sklada`), podpis kwalifikowany UE (`#/podpis-ue`, projekt z 17.11.2026), odpis KW (`#/ksiega-wieczysta`), dyplom w innym kraju UE (`#/dyplom-ue`), ślub (`#/slub`), szafka od wystawcy (`#/szafka`), ochrona czasowa i karta pobytu (`#/ochrona-czasowa`, osoba fikcyjna), sprawy z zagranicy (`#/z-zagranicy`). DEMO, źródła, PL/EN/UK/BE/DE, tryb seniora.

## Do odnotowania (nie wdrażane)

- mObywatel na iOS ma wymagać iOS 17 od 27.01.2027 (iPhone 8/8 Plus/X bez wsparcia) – według instalki.pl; temat pasuje do `#/gotowosc`, ale nie dodajemy bez oficjalnego komunikatu MC.
- Zapis na szkolenia #wGotowości jest dostępny w aplikacji mObywatel (oficjalne wpisy promocyjne) – w prototypie jest `#/wgotowosci`.
- NASK – krajowe centrum danych dla odporności kryzysowej (informacja z X; nie wdrażane).

## Test na prawdziwym telefonie (28.10.2026)

Bielik 1.5B (ONNX q4) uruchomiony w całości w przeglądarce na telefonie Ulefone Armor 28 Ultra (Chrome, WebGPU – karta graficzna): ok. 1,5 tokena/s (16 tokenów w 10,8 s). Model pobrał się automatycznie po komunikacie, odpowiada po polsku lokalnie, bez wysyłania danych. Subiektywnie jakość odpowiedzi porównywalna z Gemmą. Domyślnie prototyp mierzy szybkość i przy wolnym urządzeniu odpowiada Gemma; Bielika można wymusić przełącznikiem „Użyj Bielika mimo wszystko”.
