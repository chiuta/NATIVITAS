# NATIVITAS — Misterul Nașterii Interioare

**RO** · Aplicație offline, într-un singur fișier HTML, care citește bradul de Crăciun ca Arbore al Vieții și adună într-un loc: un brad-sefirot interactiv, o tavă de nisip (sandwork, sandplay, sand art), călătorii ghidate de vizualizare, o hartă a vizualizării creative cu calculator de Nod Nord, un jurnal și o bibliotecă. Fără cont, fără urmărire, fără cereri către rețea (*trade-free*).

**EN** · A single-file, offline HTML app (Romanian UI) that reads the Christmas tree as the Tree of Life: an interactive tree of the ten sefirot, a sand tray (sandwork, sandplay, sand art), guided visualization journeys, a creative-visualization map with a lunar North Node calculator, a journal and a library. No account, no tracking, no network requests.

![Arbore](docs/arbore-telefon.png) ![Azi](docs/azi-telefon.png)
![Arbore, desktop](docs/arbore-desktop.png)
![Hartă, desktop](docs/harta-desktop.png)

## Cum o folosești / Use it
Deschide `index.html` în orice browser modern (telefon sau computer). Nu trebuie instalat nimic. Datele rămân în browserul tău (`localStorage`); exportă periodic din **Despre → Backup complet**.
Open `index.html` in any modern browser. Data stays in your browser; export a full backup from **Despre**.

## Fișe / Tabs
| Filă | Conține |
|---|---|
| Arbore | zece sefirot atingibile, Ida și Pingala, caduceu, căile, piloni, cele patru lumi, urcarea Kundalini |
| Azi | afirmația zilei, sefira zilei, ritual de 10 minute, lanț de lumini, întrebarea zilei |
| Hartă | harta vizualizării creative interactivă, Nodul Nord (adevărat/mediu), Shadow Work, Vision Board, mesaje, agendă, prezență, postură |
| Nisip | tavă cu Sandwork / Sandplay / Sand art, constelații, Vision Board, undo/redo, teme, export PNG |
| Călătorie | 7 sesiuni ghidate (voce și fundal sonor opționale), respirație, „Pauză sigură” |
| Jurnal · Bibliotecă · Despre | jurnal cu revizitare și export/import, bibliografie (verificat / din memorie), backup |

## Construire din sursă / Build
```bash
cd src
python3 build.py        # scrie ../index.html
```
Sursa: `src/core.js`, `src/core.css`, `src/template.html` și modulele din `src/parts/` (`tree`, `azi`, `harta`, `sand`, `journey`, `jurnal`). Fără dependențe externe; Python 3 doar pentru asamblare.

## Observații / Notes
- Corespondența brad = Arborele Vieții este o lectură esoterică modernă, sincretică, oferită ca cheie simbolică de contemplare, nu ca doctrină kabbalistică sau creștină tradițională.
- Nodul Nord se calculează local (nod adevărat sau mediu, cu aproximări de fus orar); lângă schimbările de semn poate diferi cu zile față de tabele tipărite.
- Aplicația este un instrument de reflecție și nu înlocuiește consultul medical sau psihoterapia.
- Itemii de bibliografie marcați „din memorie” trebuie verificați înainte de citare.

## Licență / License
Apache-2.0 — vezi [LICENSE](LICENSE) și [NOTICE](NOTICE). Securitate: [SECURITY.md](SECURITY.md).
Realizat de Alexio cu Claude, în spiritul trade-free. Contact: alexio@trom.tf
