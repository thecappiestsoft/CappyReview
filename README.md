# CappyReview – powtórki dla całej klasy

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyReview na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyreview/)

**Aplikacja: https://app.cappysoft.pl/CappyReview/**

Narzędzie dla nauczyciela. Wybiera kilka pytań z dawnych tematów na początek lekcji i pilnuje, kiedy do każdego tematu wrócić.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Rozgrzewka:** 3–5 pytań z tematów, które pora odświeżyć. Na rzutniku pytanie, potem odpowiedź i jedno kliknięcie: dobrze, średnio, słabo.
- **Klawiatura:** spacja – odpowiedź, 1, 2, 3 – ocena, strzałki – poprzednie i następne pytanie, Esc – koniec.
- **Przed sprawdzianem:** do 10 pytań z najsłabszych tematów jednego działu.
- **Tematy:** pytania z odpowiedziami i obrazkami, siła pamięci, data następnej powtórki, import i eksport CSV (temat; pytanie; odpowiedź; dział).
- **Kilka klas:** każda ma swoje dni lekcji. Tematy można skopiować do równoległej klasy, a powtórki liczą się tam osobno.
- **Plan:** najbliższe trzy tygodnie i najsłabsze tematy.
- **Wydruk:** kartki dla uczniów, odpowiedzi na osobnej stronie.

## Jak liczone są odstępy

Uproszczony algorytm SM-2 dla tematu. Po ocenie „dobrze” temat wraca po 1 dniu, po 3 dniach, a potem po coraz dłuższej przerwie. Po „słabo” wraca na najbliższej lekcji. Powtórka przed czasem nie wydłuża odstępu na zapas. Siła pamięci jest przybliżeniem.

Program nie zbiera danych uczniów. Wszystko zostaje w przeglądarce, a na inny komputer przenosi się plikiem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyReview/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
