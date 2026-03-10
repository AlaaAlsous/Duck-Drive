# Duck Drive

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?logo=visualstudiocode&logoColor=white)
![Nodemon](https://img.shields.io/badge/nodemon-76D04B?logo=nodemon&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Beskrivning

Duck Drive ar en fullstack-applikation for enkel filhantering i webblasaren. Frontend ar byggd med Vue 3 + Vite och backend med Express (Node.js) samt sessionsbaserad autentisering. Varje anvandare far en egen filyta under `server/files/<username>`, medan inloggningsuppgifter lagras i `server/users.json` med bcrypt-hashade losenord.

Systemet stodjer registrering/inloggning/utloggning, filuppladdning, mappuppladdning, skapande av mappar, namnbyte, borttagning, nedladdning och forhandsvisning av flera filtyper (text, bild, ljud, video och PDF). Sokning i filistan sker med fuzzy search for snabb filtrering.

Arkitekturen ar avsiktligt filbaserad och lokal for att vara enkel att starta utan databas. Backend erbjuder tydliga API-endpoints for auth och filer, medan Vue-klienten hanterar UI, sokning, visning och interaktioner.

Backend-exponeringen bestar av tva huvudsakliga delar:

- Autentisering: `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/auth/status`.
  Registrering validerar username/password, hashar losenord med bcrypt (cost 10), sparar anvandare i `server/users.json` och skapar anvandarmapp under `server/files/<username>`.
- Filhantering: skyddade endpoints bakom session (`authMiddleware`).
  `GET /api/files` listar filer/mappar i aktuell sokvag, `GET /api/files/:filename` hamtar fil eller zippar mapp for nedladdning, `POST /api/upload` laddar upp en fil, `POST /api/upload-folder` laddar upp mappstruktur, `POST /api/folders` skapar ny mapp, `PUT /api/files/:filename` byter namn och `DELETE /api/files/:filename` tar bort fil/mapp.

Frontenden (under `src/`) innehaller ett Drive-liknande UI:

- Inloggningsvy med vaxling mellan logga in och registrera.
- Sidomeny med knapp for "Nytt" (ny mapp, ladda upp fil, ladda upp mapp).
- Filarea med drag-and-drop, dubbelklick for oppna mapp/fil, vald rad, samt knappar for ta bort, ladda ner och byt namn.
- Sokfalt med fuzzy search pa filnamn.
- Forhandsvisning i modal for text, bild, ljud, video och PDF.
- Morkt/ljust lage via toggle i toppbaren.

## Projektstruktur

```text
Duck Drive/
|- index.html
|- jsconfig.json
|- LICENSE
|- package.json
|- README.md
|- vite.config.js
|- public/
|- server/
|  |- server.js
|  |- users.json
|  |- files/
|- src/
|  |- App.vue
|  |- main.js
|  |- assets/
|  |  |- icons/
|  |- components/
|     |- DialogWindow.vue
|     |- FileArea.vue
|     |- FileRow.vue
|     |- LoginForm.vue
|     |- SearchBar.vue
|     |- Sidebar.vue
|     |- SidebarButton.vue
|     |- UserDropdown.vue
```

## English Summary

Duck Drive is a Vue + Express file manager app with session-based authentication. Users can register/login and manage files in their own personal storage folder (`server/files/<username>`). The app supports file and folder uploads, folder creation, rename, delete, download, and in-browser preview for common file types.

Run it with:

```bash
npm install
```

Start backend (Express):

```bash
npm start
```

Start frontend dev server (Vite) in another terminal:

```bash
npm run dev
```

Build frontend for production:

```bash
npm run build
```

## Huvudmeny

Webbgranssnittet innehaller:

- Logga in / Registrera - autentisering via formularet i `LoginForm.vue`
- Nytt - oppnar meny for ny mapp, ladda upp fil, ladda upp mapp
- Sok - fuzzy sokning pa filnamn
- Filvy - lista med namn, andringsdatum, storlek och atgardsknappar
- Forhandsvisning - modal for text/bild/ljud/video/PDF
- Logga ut - via anvandardropdown

## Sokning och filhantering

- Fuzzy sokning - filtrerar filer mappar i realtid
- Navigering - dubbelklick pa mapp for att ga in, "Tillbaka" for att ga upp
- Uppladdning - enkel fil eller hela mappstrukturer
- Hantering - byt namn, ta bort, ladda ner
- Mappnedladdning - mappar levereras som zip vid nedladdning

## Funktioner

- Sessionsbaserad autentisering med `express-session`
- Losenordshashning med `bcrypt`
- Anvandar-isolerad lagring per konto i `server/files/<username>`
- Skydd mot path traversal via validering av sokvagar
- CRUD-liknande filoperationer: lista, skapa mapp, ladda upp, byt namn, radera, hamta
- Filforhandsvisning i klienten for flera format
- Morkt/ljust tema med toggle

## Sa har kor du programmet

1. Oppna projektet och installera beroenden

```powershell
npm install
```

2. Starta backend-servern

```powershell
npm start
```

3. Starta Vite dev-server i ett nytt terminalfonster

```powershell
npm run dev
```

4. Oppna klienten i webblasaren (vanligen `http://localhost:5173`)

## Vad anvandaren gor efter att programmet startar

- Skapar konto eller loggar in
- Skapar mappar via "Nytt"
- Laddar upp filer eller hela mappar
- Navigerar i mappar med dubbelklick och "Tillbaka"
- Soker filer i sokrutan
- Forhandsvisar filer i modal
- Laddar ner, byter namn eller tar bort filer/mappar

## API-endpoints

Autentisering

- POST `/api/register` - Registrerar anvandare
- POST `/api/login` - Loggar in anvandare
- POST `/api/logout` - Loggar ut anvandare
- GET `/api/auth/status` - Returnerar auth-status och username

Filer (kraver inloggning)

- GET `/api/files` - Listar filer/mappar i aktuell sokvag
- GET `/api/files/:filename` - Hamtar fil eller zippar mapp
- POST `/api/upload` - Laddar upp en fil
- POST `/api/upload-folder` - Laddar upp mappinnehall med struktur
- POST `/api/folders` - Skapar ny mapp
- PUT `/api/files/:filename` - Byter namn pa fil
- DELETE `/api/files/:filename` - Tar bort fil eller mapp

## Datafiler

- `server/users.json` - Lista med anvandare och hashade losenord
- `server/files/<username>/` - Anvandarens personliga filyta

### Exempel: server/users.json

```json
[
  {
    "username": "alice",
    "password": "$2b$10$..."
  }
]
```

### Exempel: server/files/alice/

```text
server/files/alice/
|- cv.pdf
|- profile.jpg
|- notes.txt
|- School/
|  |- report.docx
```

## Utvecklare

- Alaa Alsous
- Brian Bridgeman
- Jesper Olofsson

## Sprak, Plattform, Verktyg

- Sprak: JavaScript
- Frontend: Vue 3 + Vite
- Backend: Node.js + Express
- Verktyg: VS Code, Nodemon
