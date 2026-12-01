# 🎸 RockVoc – studio wokalne

**Polski** | [English](README.en.md)

Darmowe studio nagraniowe w przeglądarce, przygotowane z myślą o osobach bez doświadczenia.
Nagrywasz wokal do podkładu, poprawiasz go, dodajesz efekty i zapisujesz gotowy utwór, np. jako MP3.
Program nie wymaga instalacji ani zakładania konta.

## Możliwości

Po uruchomieniu wybierasz tryb: **Studio** (wszystkie narzędzia) albo **Tryb dziecięcy**.

### Tryb dziecięcy 🧸

- Duże, kolorowe przyciski, odliczanie 3-2-1 i jeden czerwony przycisk **Nagraj**.
- Trzy style kolorów: 🌈 Kolorowy, 👧 Dziewczynka (różowy) i 👦 Chłopiec (niebieski).
- **22 zabawne głosy:** m.in. Robot, Wiewiórka, Mysz, Potwór, Dinozaur, Olbrzym, Kosmita, Duch, Pod wodą, Chór, Jaskinia, Kosmos, Rockman, Stare radio, Kręciołek, Żaba, Papuga i Na wspak (nagranie od tyłu). Głos zmienia tylko śpiew, nie piosenkę, i można go zmienić także po nagraniu. Suwak **Moc głosu** (0–100%) ustawia, jak mocno głos ma się zmienić.
- **Odliczanie 3-2-1** włączane przyciskiem ⏱️ obok mikrofonu (domyślnie włączone; po odznaczeniu nagrywanie startuje od razu).
- **Podkład – nagrany albo z pliku:**
  - nagraj własny podkład mikrofonem (np. gitara, pianino, beatbox), a potem zaśpiewaj do niego;
  - z pliku (MP3, WAV…): podkład startuje razem z nagraniem i zapisuje się czysto.
- **Duże suwaki „Podkład” i „Głos”** obok przycisku nagrywania – osobna głośność podkładu i głosu w nagraniu, którą można zmieniać także podczas odsłuchu.
- **Moje nagrania:** odtwarzanie z pauzą (▶ / ❚❚ – wznawia od miejsca pauzy), pasek przewijania, pobieranie jako MP3 i usuwanie.
- Działa także na telefonach: kolory są obok nazwy programu, a pod spodem kolejno podkład, nagrywanie, zabawne głosy i moje nagrania. Przycisk ⛶ włącza pełny ekran (w trybie dziecięcym i w studiu; nie działa w Safari na iPhonie).
- Własny prosty samouczek (podkład, nagrywanie, odliczanie, głośność, głosy, nagrania oraz pełny ekran i instalacja dla rodzica). Wyjście do studia wymaga przytrzymania przycisku przez 3 sekundy, żeby dziecko nie wyszło przypadkiem.
- **Darmowy i do użytku domowego:** RockVoc jest bezpłatny (licencja MIT). Nagrania z cudzymi piosenkami są tylko do użytku domowego – nie publikuj ich w internecie bez zgody autorów piosenek.

### Studio

- **Nagrywanie:** wybór mikrofonu, miernik poziomu z ostrzeżeniem o przesterze, odsłuch w słuchawkach, odliczanie 4-3-2-1, metronom, dogrywanie poprawek w środku nagrania.
- **Wiele ścieżek:** każda ma głośność, panoramę, wyciszenie i solo. Nagrania przesuwasz w czasie myszą.
- **Efekty z gotowymi ustawieniami** („Wokal naturalny”, „Radiowy”, „Sala koncertowa”, „Echo” i inne): filtr dudnień, korektor (bas, środek, góra), kompresja, pogłos, echo oraz suwak **Moc efektu** (0–200%), który wzmacnia lub osłabia cały efekt naraz.
- **Edycja:** przycinanie, usuwanie i wyciszanie fragmentów, powolne podgłaśnianie i wyciszanie, normalizacja, usuwanie szumu w przerwach, kopiuj / wytnij / wklej, cofnij / ponów.
- **Import:** MP3, WAV, OGG, FLAC, M4A, WebM (także przez przeciągnięcie pliku na okno).
- **Eksport:** MP3, WAV (16/24/32-bit), M4A / WebM. Można zapisać cały miks, pojedynczą ścieżkę albo tylko zaznaczony fragment.
- **Projekty:** zapis i odczyt pliku `.wokal`, żeby wrócić do pracy później.
- **10 motywów kolorystycznych:** ciemne (Noc, Rock, Ocean, Szmaragd, Zachód słońca) i jasne (Jasny, Piasek, Niebo, Lawenda, Mięta). Domyślny jest Piasek, a wybór zapamiętuje się w przeglądarce.
- **Samouczek:** krótka wycieczka po programie przy pierwszym uruchomieniu (także pełny ekran i instalacja jako aplikacja). Można ją włączyć ponownie w oknie Pomoc.
- **Dwa języki:** polski i angielski, z przełącznikiem PL / EN w górnym pasku.

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce **Chrome**, **Edge** lub **Firefox**.
2. Pozwól na dostęp do mikrofonu, gdy przeglądarka o to zapyta.
3. Przy pierwszym uruchomieniu samouczek pokaże, gdzie co jest. Szczegółową instrukcję znajdziesz w oknie **Pomoc** (ikona ze znakiem zapytania).

> Zalecamy słuchawki. Bez nich podkład nagra się razem z głosem.

## Pełny ekran i instalacja jako aplikacja

- **Pełny ekran:** na komputerze klawisz <kbd>F11</kbd>, na telefonie przycisk ⛶ w górnym pasku (Safari na iPhonie nie obsługuje pełnego ekranu stron).
- **Windows** (Chrome lub Edge): przycisk **Zainstaluj** w górnym pasku albo ikona instalacji w pasku adresu. RockVoc otwiera się wtedy we własnym oknie i jest w menu Start.
- **Android** (Chrome): przycisk **Zainstaluj** albo menu ⋮ → **Zainstaluj aplikację** / **Dodaj do ekranu głównego**.
- **iPhone i iPad** (Safari): **Udostępnij → Do ekranu początkowego** dodaje skrót.
- Instalacja działa ze strony `https://` (np. GitHub Pages), a nie z pliku otwartego z dysku. Zainstalowana aplikacja zawsze wczytuje najnowszą wersję, a bez internetu otwiera ostatnio zapisaną.

## Prywatność

Program działa w całości w Twojej przeglądarce. Nagrania **nigdy nie są wysyłane** do żadnego serwera.
Jedynie przy pierwszym eksporcie do MP3 przeglądarka pobiera koder MP3 z `cdnjs.cloudflare.com`.

## Publikacja w internecie

Mikrofon działa w przeglądarce **tylko na stronach z adresem `https://`**.
Poniższe darmowe hostingi zapewniają https automatycznie.

### GitHub Pages

1. Załóż konto na [github.com](https://github.com) i utwórz nowe **publiczne** repozytorium, np. `studio-wokalne`.
2. Kliknij **Add file → Upload files** i wgraj wszystkie pliki z tego folderu.
3. Wejdź w **Settings → Pages**. W sekcji *Build and deployment* wybierz **Deploy from a branch**, gałąź `main`, folder `/ (root)`, a następnie **Save**.
4. Po 1–2 minutach strona będzie dostępna pod adresem `https://TWOJA-NAZWA.github.io/NAZWA-REPOZYTORIUM/`.

Oficjalna wersja RockVoc: **https://nalatomojpies-maker.github.io/RockVoc-app/**
Strona projektu: **https://nalatomojpies-maker.github.io/RockVoc-web/**

### Netlify (najszybciej, bez Gita)

1. Wejdź na [app.netlify.com/drop](https://app.netlify.com/drop) i zaloguj się.
2. Przeciągnij cały folder z programem na stronę.
3. Gotowe. Netlify poda adres `https://…netlify.app`, który możesz zmienić w ustawieniach.

## Licencja

Kod RockVoc: © 2026 Bartek, licencja [MIT](LICENSE).
Możesz go swobodnie używać, zmieniać i rozpowszechniać, także komercyjnie. Warunek: zachowaj informację o autorze i treść licencji.

Oprogramowanie zewnętrzne (koder MP3 **lamejs**, licencja LGPL-3.0) opisuje plik [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
