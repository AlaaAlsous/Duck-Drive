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

Duck Drive är en fullstack-applikation för enkel filhantering i webbläsaren. Frontend är byggd med Vue 3 + Vite och backend med Express (Node.js) samt sessionsbaserad autentisering. Varje användare får en egen filyta under `server/files/<username>`, medan inloggningsuppgifter lagras i `server/users.json` med bcrypt-hashade lösenord.

Systemet stödjer registrering/inloggning/utloggning, filuppladdning, mappuppladdning, skapande av mappar, namnbyte, borttagning, nedladdning och förhandsvisning av flera filtyper (text, bild, ljud, video och PDF). Sökning i filistan sker med fuzzy search för snabb filtrering.

Arkitekturen är avsiktligt filbaserad och lokal för att vara enkel att starta utan databas. Backend erbjuder tydliga API-endpoints för auth och filer, medan Vue-klienten hanterar UI, sökning, visning och interaktioner.

Backend-exponeringen består av två huvudsakliga delar:

- Autentisering: `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/auth/status`.
  Registrering validerar username/password, hashar lösenord med bcrypt (cost 10), sparar användare i `server/users.json` och skapar användarmapp under `server/files/<username>`.
- Filhantering: skyddade endpoints bakom session (`authMiddleware`).
  `GET /api/files` listar filer/mappar i aktuell sökväg, `GET /api/files/:filename` hämtar fil eller zippar mapp för nedladdning, `POST /api/upload` laddar upp en fil, `POST /api/upload-folder` laddar upp mappstruktur, `POST /api/folders` skapar ny mapp, `PUT /api/files/:filename` byter namn och `DELETE /api/files/:filename` tar bort fil/mapp.

Frontenden (under `src/`) innehåller ett Drive-liknande UI:

- Inloggningsvy med växling mellan logga in och registrera.
- Sidomeny med knapp för "Nytt" (ny mapp, ladda upp fil, ladda upp mapp).
- Filarea med drag-and-drop, dubbelklick för att öppna mapp/fil, vald rad, samt knappar för ta bort, ladda ner och byt namn.
- Sökfält med fuzzy search på filnamn.
- Förhandsvisning i modal för text, bild, ljud, video och PDF.
- Mörkt/ljust läge via toggle i toppbaren.

## Projektstruktur

```text
Duck-Drive/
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

Webbgränssnittet innehåller:

- Logga in / Registrera - autentisering via formuläret i `LoginForm.vue`
- Nytt - öppnar meny för ny mapp, ladda upp fil, ladda upp mapp
- Sök - fuzzy sökning på filnamn
- Filvy - lista med namn, ändringsdatum, storlek och åtgärdsknappar
- Förhandsvisning - modal för text/bild/ljud/video/PDF
- Logga ut - via användardropdown

## Sökning och filhantering

- Fuzzy sökning - filtrerar filer och mappar i realtid
- Navigering - dubbelklick på mapp för att gå in, "Tillbaka" för att gå upp
- Uppladdning - enkel fil eller hela mappstrukturer
- Hantering - byt namn, ta bort, ladda ner
- Mappnedladdning - mappar levereras som zip vid nedladdning

## Funktioner

- Sessionsbaserad autentisering med `express-session`
- Lösenordshashning med `bcrypt`
- Användarisolerad lagring per konto i `server/files/<username>`
- Skydd mot path traversal via validering av sökvägar
- CRUD-liknande filoperationer: lista, skapa mapp, ladda upp, byt namn, radera, hämta
- Filförhandsvisning i klienten för flera format
- Mörkt/ljust tema med toggle

## Så här kör du programmet

1. Öppna projektet och installera beroenden

```powershell
npm install
```

2. Starta backend-servern

```powershell
npm start
```

   Eller med automatisk omstart vid kodändringar (nodemon):

```powershell
npm run start:dev
```

3. Starta Vite dev-server i ett nytt terminalfönster

```powershell
npm run dev
```

4. Öppna klienten i webbläsaren (vanligen `http://localhost:5173`)

## Vad användaren gör efter att programmet startar

- Skapar konto eller loggar in
- Skapar mappar via "Nytt"
- Laddar upp filer eller hela mappar
- Navigerar i mappar med dubbelklick och "Tillbaka"
- Söker filer i sökrutan
- Förhandsvisar filer i modal
- Laddar ner, byter namn eller tar bort filer/mappar

## API-endpoints

Autentisering

- POST `/api/register` - Registrerar användare
- POST `/api/login` - Loggar in användare
- POST `/api/logout` - Loggar ut användare
- GET `/api/auth/status` - Returnerar auth-status och username

Filer (kräver inloggning)

- GET `/api/files` - Listar filer/mappar i aktuell sökväg
- GET `/api/files/:filename` - Hämtar fil eller zippar mapp
- POST `/api/upload` - Laddar upp en fil
- POST `/api/upload-folder` - Laddar upp mappinnehåll med struktur
- POST `/api/folders` - Skapar ny mapp
- PUT `/api/files/:filename` - Byter namn på fil
- DELETE `/api/files/:filename` - Tar bort fil eller mapp

## Datafiler

- `server/users.json` - Lista med användare och hashade lösenord
- `server/files/<username>/` - Användarens personliga filyta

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

## Språk, Plattform, Verktyg

- Språk: JavaScript
- Frontend: Vue 3 + Vite
- Backend: Node.js + Express
- Verktyg: VS Code, Nodemon
