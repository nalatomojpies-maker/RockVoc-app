# Oprogramowanie zewnętrzne / Third-party notices

RockVoc – studio wokalne korzysta z następującego oprogramowania zewnętrznego.

## lamejs 1.2.1

| | |
|---|---|
| Opis | Koder MP3 w JavaScripcie (port projektu LAME) |
| Licencja | [GNU Lesser General Public License v3.0 (LGPL-3.0)](https://www.gnu.org/licenses/lgpl-3.0.html) |
| Kod źródłowy | https://github.com/zhuker/lamejs |
| Plik | https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js |
| Integralność (SRI) | `sha384-xuasJXVcyv3hZq0eYpelEkBC8l4yufatZXDsKuyCU2rqfhDCb+ftuE/mSfZAteiK` |

**Sposób użycia:** biblioteka **nie jest dołączona** do tego repozytorium ani zmieniana.
Przeglądarka użytkownika pobiera ją z cdnjs.cloudflare.com dopiero przy eksporcie do MP3.
Każdą zgodną wersję biblioteki można podstawić, zmieniając stałe `LAME_URL` i `LAME_INTEGRITY` w pliku `index.html`.

---

**Usage:** lamejs is **not bundled** with this repository and is used unmodified.
It is loaded by the user's browser from cdnjs.cloudflare.com only when exporting to MP3.
It can be replaced with any compatible build by changing the `LAME_URL` and `LAME_INTEGRITY` constants in `index.html`.
