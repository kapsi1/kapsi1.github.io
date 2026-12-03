import { L, type Text } from "../i18n/ui";

// Text values: a plain string (same in both languages) or L(en, pl).

export type Category = "app" | "extension" | "game";

export type Media =
  | { type: "img"; src: string; caption: Text }
  | { type: "video"; src: string; poster: string; caption: Text };

export interface Project {
  id: string;
  category: Category;
  title: Text;
  kicker: Text;
  short: Text;
  /** Search and link-preview description (about 110–160 characters); `short` is used when absent. */
  seo?: Text;
  tagline: Text;
  links: { live?: string; play?: string; store?: string; github?: string };
  media: [Media, ...Media[]];
  about: Text[];
  features: [name: Text, description: Text][];
  tech: [group: Text, items: Text[]][];
  meta: { role?: Text; year?: Text; status?: Text };
}

export const categories: Category[] = ["app", "extension", "game"];

const LIVE = L("Live", "Online");
const PUBLISHED = L("Published", "Opublikowane");
const SOLO = L("Solo", "Samodzielnie");
const EXTENSION = L("Extension", "Rozszerzenie");

type Game = Pick<Project, "id" | "title" | "short" | "seo" | "tagline" | "about" | "features"> & {
  play: string;
  year: string;
};

const game = ({ play, year, ...project }: Game): Project => ({
  ...project,
  category: "game",
  kicker: L("Browser game", "Gra przeglądarkowa"),
  links: { play, github: `https://github.com/kapsi1/${project.id}` },
  media: [
    { type: "video", src: `/${project.id}.mp4`, poster: `/${project.id}.jpg`, caption: L("Gameplay", "Rozgrywka") },
    { type: "img", src: `/screenshots/${project.id}.webp`, caption: L("In-game view", "Widok gry") },
  ],
  tech: [["Stack", ["TypeScript", "HTML Canvas", "Parcel"]]],
  meta: { role: SOLO, year, status: L("Playable", "Grywalna") },
});

export const projects: Project[] = [
  {
    id: "trivimo",
    category: "app",
    title: "Trivimo",
    kicker: L("Web app (PWA)", "Aplikacja webowa (PWA)"),
    short: L(
      "Personal health dashboard: sleep, workouts, trends, a food diary and an energy balance estimate in one app.",
      "Osobisty panel zdrowia: sen, treningi, trendy, dziennik jedzenia i szacunek bilansu energii w jednej aplikacji.",
    ),
    tagline: L(
      "Data from my watch, scale and plate, finally in one place.",
      "Dane z zegarka, wagi i talerza, wreszcie w jednym miejscu.",
    ),
    links: { live: "https://trivimo-demo.fly.dev" },
    media: [
      {
        type: "img",
        src: "/screenshots/trivimo-1-day.webp",
        caption: L(
          "Day overview: weight, calories, steps, heart rate and readiness",
          "Przegląd dnia: masa, kalorie, kroki, tętno i gotowość",
        ),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-2-sleep.webp",
        caption: L("Sleep: hypnogram, phases and night metrics", "Sen: hipnogram, fazy i wskaźniki nocy"),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-3-workout.webp",
        caption: L("Workout with heart rate zones and a route map", "Trening ze strefami tętna i mapą trasy"),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-4-trends.webp",
        caption: L("Trends with averages for the chosen period", "Trendy ze średnimi dla wybranego okresu"),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-5-table.webp",
        caption: L(
          "Day table with weekly summaries and CSV export",
          "Tabela dni z podsumowaniami tygodni i eksportem CSV",
        ),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-6-food.webp",
        caption: L("Food diary with daily goals and macros", "Dziennik jedzenia z celami dnia i makroskładnikami"),
      },
      {
        type: "img",
        src: "/screenshots/trivimo-7-energy.webp",
        caption: L(
          "Energy and metabolism: TDEE estimate and calorie targets",
          "Energia i metabolizm: szacunek TDEE i cele kcal",
        ),
      },
      { type: "img", src: "/screenshots/trivimo-8-mobile.webp", caption: L("Mobile view", "Widok mobilny") },
    ],
    about: [
      L(
        "Trivimo is a personal health app I built for myself. It syncs measurements from Google Health (weight, body fat, steps, heart rate, sleep and workouts, with history going back to 2016) and combines them with a food diary, body measurements and a gym log. The public demo runs on synthetic data.",
        "Trivimo to osobista aplikacja zdrowotna, tworzona na własne potrzeby. Synchronizuje pomiary z Google Health (masa, tkanka tłuszczowa, kroki, tętno, sen i treningi, z historią od 2016 roku) i łączy je z dziennikiem jedzenia, obwodami ciała i dziennikiem siłowni. Publiczne demo działa na syntetycznych danych.",
      ),
      L(
        "Besides views for the day, trends and workouts, the app estimates real energy expenditure from intake and the weight trend, and suggests calorie targets from it. Nutrition data is also available to AI assistants through its own MCP server, so meals can be logged by talking to Claude or ChatGPT.",
        "Oprócz widoków dnia, trendów i treningów aplikacja szacuje rzeczywisty wydatek energii na podstawie jedzenia i trendu masy ciała, a na tej podstawie proponuje cele kalorii. Dane żywieniowe są też dostępne dla asystentów AI przez własny serwer MCP, więc posiłki można zapisywać w rozmowie z Claude albo ChatGPT.",
      ),
      L(
        "Under the hood: a modular TypeScript monolith with a React frontend and a Node.js server using the built-in node:sqlite module. REST and MCP call the same services, the database schema evolves through explicit migrations, and the gym module works offline thanks to a service worker and an IndexedDB sync queue. The app is covered by over a hundred test files and deployed with Docker to Fly.io.",
        "Od środka: modularny monolit w TypeScript z frontendem w React i serwerem Node.js na wbudowanym module node:sqlite. REST i MCP korzystają z tych samych serwisów, schemat bazy zmienia się przez jawne migracje, a moduł siłowni działa offline dzięki service workerowi i kolejce synchronizacji w IndexedDB. Aplikację pokrywa ponad sto plików testów, a wdrożenie odbywa się przez Dockera na Fly.io.",
      ),
    ],
    features: [
      [
        L("Google Health sync", "Synchronizacja z Google Health"),
        L(
          "Weight, body fat, steps, distance, calories, heart rate, sleep and workouts, with full history",
          "Masa, tkanka tłuszczowa, kroki, dystans, kalorie, tętno, sen i treningi, z pełną historią",
        ),
      ],
      [
        L("Sleep analysis", "Analiza snu"),
        L(
          "Hypnogram, sleep phases, night metrics and sleep score and readiness estimates",
          "Hipnogram, fazy snu, wskaźniki nocy oraz szacunki jakości snu i gotowości",
        ),
      ],
      [
        L("Workouts and routes", "Treningi i trasy"),
        L(
          "Heart rate charts with zones and routes on MapLibre maps with several tile sources",
          "Wykresy tętna ze strefami i trasy na mapach MapLibre z kilkoma źródłami podkładów",
        ),
      ],
      [
        L("Trends and day table", "Trendy i tabela dni"),
        L(
          "Charts for any period, weekly summaries, configurable columns and CSV export",
          "Wykresy dla dowolnego okresu, podsumowania tygodni, konfigurowalne kolumny i eksport CSV",
        ),
      ],
      [
        L("Food diary", "Dziennik jedzenia"),
        L(
          "Versioned products and recipes, daily goals, statistics and imports from Google Sheets, FatSecret and CSV",
          "Wersjonowane produkty i przepisy, cele dnia, statystyki oraz import z Arkuszy Google, FatSecret i CSV",
        ),
      ],
      [
        L("Energy and metabolism", "Energia i metabolizm"),
        L(
          "TDEE estimated from intake and weight change, with calorie targets for the chosen pace",
          "TDEE szacowane z jedzenia i zmiany masy ciała, z celami kcal dla wybranego tempa",
        ),
      ],
      [
        L("MCP server for AI assistants", "Serwer MCP dla asystentów AI"),
        L(
          "Fourteen nutrition tools over Streamable HTTP, written without an SDK",
          "Czternaście narzędzi żywieniowych przez Streamable HTTP, napisanych bez SDK",
        ),
      ],
      [
        L("Gym log, also offline", "Dziennik siłowni, także offline"),
        L(
          "Spreadsheet-like plan, workout timer with Wake Lock and an offline sync queue",
          "Plan w stylu arkusza, stoper treningu z Wake Lock i kolejka synchronizacji offline",
        ),
      ],
    ],
    tech: [
      ["Frontend", ["React", "TypeScript", "Vite", "MapLibre GL", "Service Worker"]],
      ["Backend", ["Node.js", "SQLite (node:sqlite)", "Zod", "Web Push", "MCP"]],
      [L("Tooling & infra", "Narzędzia i infrastruktura"), ["Node test runner", "GitHub Actions", "Docker", "Fly.io"]],
    ],
    meta: {
      role: L("Solo — design & full-stack", "Samodzielnie — projekt i full-stack"),
      year: "2026",
      status: L("Live demo", "Demo online"),
    },
  },
  {
    id: "subtracker",
    category: "app",
    title: "SubTracker",
    kicker: L("Web app", "Aplikacja webowa"),
    short: L(
      "Subscription payment manager: dashboard, reminders, budgets and Google Calendar export.",
      "Menedżer płatności za subskrypcje: panel, przypomnienia, budżety i eksport do Kalendarza Google.",
    ),
    seo: L(
      "Web app for tracking subscriptions and recurring payments: totals and a 12-month forecast, email and push reminders, budgets and calendar export.",
      "Aplikacja do śledzenia subskrypcji i cyklicznych płatności: sumy i prognoza na 12 miesięcy, przypomnienia e-mail i push, budżety i eksport do kalendarza.",
    ),
    tagline: L("All your recurring payments in one place.", "Wszystkie cykliczne płatności w jednym miejscu."),
    links: { live: "https://www.subtracker.cc", github: "https://github.com/kapsi1/subscription-tracker" },
    media: [
      {
        type: "img",
        src: "/screenshots/subtracker-dashboard.webp",
        caption: L("Dashboard with this month's payments", "Panel z płatnościami w bieżącym miesiącu"),
      },
      {
        type: "img",
        src: "/screenshots/subtracker-charts.webp",
        caption: L("Payment calendar and 12-month forecast", "Kalendarz płatności i prognoza na 12 miesięcy"),
      },
      {
        type: "img",
        src: "/screenshots/subtracker-subscriptions.webp",
        caption: L("Subscription list", "Lista subskrypcji"),
      },
      { type: "img", src: "/screenshots/subtracker-mobile.webp", caption: L("Mobile view", "Widok mobilny") },
    ],
    about: [
      L(
        "Recurring payments are easy to lose track of: they renew silently, in different currencies and on different cycles. SubTracker collects them in one place and shows what they really cost.",
        "Cykliczne płatności łatwo przeoczyć: odnawiają się po cichu, w różnych walutach i cyklach. SubTracker zbiera je w jednym miejscu i pokazuje, ile naprawdę kosztują.",
      ),
      L(
        "The dashboard shows monthly and yearly totals, cost by category, a 12-month forecast and a payment calendar. Email and web push reminders arrive before each billing date, and a budget threshold triggers an alert when spending exceeds it.",
        "Panel pokazuje sumy miesięczne i roczne, koszty według kategorii, prognozę na 12 miesięcy i kalendarz płatności. Przypomnienia e-mail i web push przychodzą przed każdym terminem, a próg budżetu wywołuje alert po jego przekroczeniu.",
      ),
      L(
        "Under the hood: a pnpm monorepo with a Next.js frontend, a NestJS API and a shared types package. Alerts are processed by a BullMQ queue on Redis, the API is documented with Swagger, and the code is covered by unit tests and Playwright E2E tests.",
        "Od środka: monorepo pnpm z frontendem w Next.js, API w NestJS i współdzielonym pakietem typów. Alerty przetwarza kolejka BullMQ na Redisie, API jest udokumentowane w Swaggerze, a kod pokrywają testy jednostkowe i testy E2E w Playwright.",
      ),
    ],
    features: [
      [
        L("Interactive dashboard", "Interaktywny panel"),
        L(
          "Monthly and yearly totals, category charts, 12-month forecast and payment calendar",
          "Sumy miesięczne i roczne, wykresy kategorii, prognoza na 12 miesięcy i kalendarz płatności",
        ),
      ],
      [
        L("Subscription management", "Zarządzanie subskrypcjami"),
        L(
          "Search, filtering, custom billing cycles, categories with own icons and colors, JSON import and export",
          "Wyszukiwanie, filtrowanie, własne cykle rozliczeniowe, kategorie z własnymi ikonami i kolorami, import i eksport JSON",
        ),
      ],
      [
        L("Notifications", "Powiadomienia"),
        L(
          "Email and web push reminders 1–30 days before billing",
          "Przypomnienia e-mail i web push od 1 do 30 dni przed płatnością",
        ),
      ],
      [
        L("Google Calendar export", "Eksport do Kalendarza Google"),
        L(
          "Add any subscription to Google Calendar with one click",
          "Dodanie dowolnej subskrypcji do Kalendarza Google jednym kliknięciem",
        ),
      ],
      [
        L("Budgeting & alerts", "Budżetowanie i alerty"),
        L(
          "Set a monthly budget and get an email when costs exceed it",
          "Miesięczny budżet i e-mail, gdy koszty go przekroczą",
        ),
      ],
      [
        L("11 languages", "11 języków"),
        L(
          "Localized interface, dates and numbers; light and dark theme",
          "Zlokalizowany interfejs, daty i liczby; jasny i ciemny motyw",
        ),
      ],
      [
        L("PWA & mobile ready", "PWA i wsparcie urządzeń mobilnych"),
        L(
          "Installable to the home screen, responsive on phones",
          "Instalacja na ekranie głównym i responsywny układ na telefonach",
        ),
      ],
      [
        L("Secure authentication", "Bezpieczne uwierzytelnianie"),
        L(
          "Email and password with verification and reset, Google sign-in, rate limiting",
          "E-mail i hasło z weryfikacją i resetem, logowanie Google, limity zapytań",
        ),
      ],
    ],
    tech: [
      ["Frontend", ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Recharts"]],
      ["Backend", ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "BullMQ"]],
      [L("Tooling & infra", "Narzędzia i infrastruktura"), ["Playwright", "Vitest", "Jest", "Docker Compose"]],
    ],
    meta: { role: L("Solo — design & full-stack", "Samodzielnie — projekt i full-stack"), year: "2026", status: LIVE },
  },
  {
    id: "snack",
    category: "app",
    title: "Snack",
    kicker: L("Web app", "Aplikacja webowa"),
    short: L(
      "Real-time chat with direct messages, file uploads and audio/video calls.",
      "Komunikator w czasie rzeczywistym z wiadomościami prywatnymi, plikami i połączeniami audio/wideo.",
    ),
    seo: L(
      "Slack-style team chat built with React, Node.js and Socket.io: channels, direct messages, threads, reactions, file uploads and WebRTC video calls.",
      "Czat zespołowy w stylu Slacka w React, Node.js i Socket.io: kanały, wiadomości prywatne, wątki, reakcje, pliki i połączenia wideo przez WebRTC.",
    ),
    tagline: L("A Slack-style team chat, built full-stack.", "Czat zespołowy w stylu Slacka, napisany full-stack."),
    links: { live: "https://snack-six.vercel.app", github: "https://github.com/kapsi1/Srack" },
    media: [
      {
        type: "img",
        src: "/screenshots/snack-channel.webp",
        caption: L("Channel with Markdown, mentions and reactions", "Kanał z Markdownem, wzmiankami i reakcjami"),
      },
      { type: "img", src: "/screenshots/snack-thread.webp", caption: L("Thread replies", "Odpowiedzi w wątku") },
      { type: "img", src: "/screenshots/snack-dm.webp", caption: L("Direct messages", "Wiadomości prywatne") },
    ],
    about: [
      L(
        "Snack is a Slack clone that reproduces the core of team communication: public and private channels, direct messages, threads, reactions, mentions and saved messages. It started from a Figma UI skeleton and was turned into a full-stack application.",
        "Snack to klon Slacka odtwarzający podstawy komunikacji zespołowej: kanały publiczne i prywatne, wiadomości bezpośrednie, wątki, reakcje, wzmianki i zapisane wiadomości. Zaczął się od szkieletu UI z Figmy i został rozbudowany w aplikację full-stack.",
      ),
      L(
        "Messages, deletions and reactions are broadcast through Socket.io rooms. The same connection carries WebRTC signalling for peer-to-peer audio and video calls, files go through Uploadcare, and data lives in PostgreSQL accessed with Prisma.",
        "Wiadomości, usunięcia i reakcje są rozsyłane przez pokoje Socket.io. To samo połączenie przenosi sygnalizację WebRTC dla połączeń audio i wideo peer-to-peer, pliki obsługuje Uploadcare, a dane trafiają do PostgreSQL przez Prisma.",
      ),
    ],
    features: [
      [
        L("Real-time messaging", "Wiadomości w czasie rzeczywistym"),
        L(
          "Public and private channels, Markdown, live updates over WebSockets",
          "Kanały publiczne i prywatne, Markdown, aktualizacje na żywo przez WebSockety",
        ),
      ],
      [L("Direct messaging", "Wiadomości bezpośrednie"), L("Private 1:1 conversations", "Prywatne rozmowy 1:1")],
      [
        L("Threads and reactions", "Wątki i reakcje"),
        L(
          "Threaded replies, emoji reactions and @mentions with autocomplete",
          "Odpowiedzi w wątkach, reakcje emoji i @wzmianki z podpowiedziami",
        ),
      ],
      [
        L("Organization", "Organizacja"),
        L(
          "Starred channels, saved messages, forwarding and in-channel search",
          "Ulubione kanały, zapisane wiadomości, przekazywanie i wyszukiwanie w kanale",
        ),
      ],
      [
        L("Files and voice messages", "Pliki i wiadomości głosowe"),
        L(
          "Images, videos, documents and recordings made in the browser",
          "Obrazy, filmy, dokumenty i nagrania wykonane w przeglądarce",
        ),
      ],
      [
        L("Audio and video calls", "Połączenia audio i wideo"),
        L("Peer-to-peer via WebRTC", "Peer-to-peer przez WebRTC"),
      ],
    ],
    tech: [
      ["Frontend", ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query"]],
      ["Backend", ["Node.js", "Express", "Socket.io", "PostgreSQL", "Prisma ORM"]],
      ["Realtime", ["WebRTC"]],
      [L("Testing", "Testy"), ["Vitest", "Testing Library", "Playwright"]],
    ],
    meta: { role: SOLO, year: "2026", status: L("Live demo", "Demo online") },
  },
  {
    id: "colors",
    category: "app",
    title: L("16,777,216 colors", "16 777 216 kolorów"),
    kicker: L("WebGL experiment", "Eksperyment WebGL"),
    short: L(
      "Interactive WebGL2 flythrough of the full RGB / HSL / HSV color space — one sphere per color.",
      "Interaktywny przelot WebGL2 przez pełną przestrzeń barw RGB / HSL / HSV — jedna kula na każdy kolor.",
    ),
    seo: L(
      "Interactive WebGL2 flythrough of all 16.7 million colors of the RGB, HSL and HSV color spaces, one sphere per color, rendered in real time in the browser.",
      "Interaktywny przelot WebGL2 przez wszystkie 16,7 mln kolorów przestrzeni RGB, HSL i HSV, jedna kula na kolor, renderowany w czasie rzeczywistym w przeglądarce.",
    ),
    tagline: L(
      "Fly through every color a true-color display can show.",
      "Przeleć przez każdy kolor, jaki pokaże ekran true-color.",
    ),
    links: { live: "/colors/index.html", github: "https://github.com/kapsi1/colors" },
    media: [
      {
        type: "img",
        src: "/colors/1.webp",
        caption: L("RGB cube with HUD and minimap", "Sześcian RGB z HUD-em i minimapą"),
      },
      { type: "img", src: "/colors/2.webp", caption: L("Inside the HSV cylinder", "Wnętrze cylindra HSV") },
      { type: "img", src: "/colors/3.webp", caption: L("HSV cylinder from outside", "Cylinder HSV z zewnątrz") },
      {
        type: "img",
        src: "/colors/4.webp",
        caption: L("Dark region of the HSL cylinder", "Ciemny obszar cylindra HSL"),
      },
    ],
    about: [
      L(
        "A true-color display can show 16,777,216 (256³) colors. This app draws every one of them as a sphere and lets you fly through them: as a 256 × 256 × 256 RGB cube, or rearranged into HSL and HSV cylinders.",
        "Ekran true-color wyświetla 16 777 216 (256³) kolorów. Ta aplikacja rysuje każdy z nich jako kulę i pozwala między nimi latać: w sześcianie RGB 256 × 256 × 256 albo w cylindrach HSL i HSV.",
      ),
      L(
        "That many spheres can't be drawn as polygons. Distant ones are instanced point sprites, nearby ones are camera-facing quads, and in both cases the fragment shader computes the exact sphere surface per pixel. Blocks of 16³ spheres outside the view are skipped, and an adaptive level of detail lowers resolution and sphere density when frames get slow.",
        "Tylu kul nie da się narysować z wielokątów. Dalekie to instancjonowane point sprite'y, bliskie to prostokąty zwrócone do kamery, a w obu przypadkach fragment shader liczy dokładną powierzchnię kuli dla każdego piksela. Bloki 16³ kul spoza kadru są pomijane, a adaptacyjny poziom szczegółów obniża rozdzielczość i gęstość kul, gdy spada liczba klatek.",
      ),
    ],
    features: [
      [
        L("Free-fly camera", "Swobodna kamera"),
        L(
          "WASD, Space and Ctrl to move, drag to look, Shift to boost, mouse wheel to change speed",
          "Ruch WASD, spacją i Ctrl, rozglądanie przeciąganiem, przyspieszenie Shiftem, prędkość kółkiem myszy",
        ),
      ],
      [
        L("Three color models", "Trzy modele barw"),
        L("RGB cube, HSL and HSV cylinders", "Sześcian RGB, cylindry HSL i HSV"),
      ],
      [
        L("16.7M instances", "16,7 mln instancji"),
        L(
          "Rendered in real time in the browser, with automatic level of detail",
          "Renderowane w czasie rzeczywistym w przeglądarce, z automatycznym poziomem szczegółów",
        ),
      ],
      [
        L("Phone mode", "Tryb telefonu"),
        L(
          "Floating joystick, speed slider and drag to look",
          "Pływający joystick, suwak prędkości i rozglądanie palcem",
        ),
      ],
      [
        L("Shareable views", "Udostępnianie widoków"),
        L("Camera position and settings are stored in the URL", "Pozycja kamery i ustawienia zapisane w adresie URL"),
      ],
    ],
    tech: [
      [L("Graphics", "Grafika"), ["WebGL2", "GLSL"]],
      [L("Language & tooling", "Język i narzędzia"), ["TypeScript", "Vite", "gl-matrix", "Playwright"]],
    ],
    meta: { role: SOLO, year: "2026", status: LIVE },
  },
  {
    id: "fb-calendar",
    category: "extension",
    title: "Facebook to Google Calendar Exporter",
    kicker: L("Chrome extension", "Rozszerzenie Chrome"),
    short: L(
      "One-click export of Facebook events to Google Calendar.",
      "Eksport wydarzeń z Facebooka do Kalendarza Google jednym kliknięciem.",
    ),
    seo: L(
      "Chrome extension that adds an Export to Google Calendar option to Facebook events, with title, date, place and description filled in.",
      "Rozszerzenie Chrome, które dodaje do wydarzeń na Facebooku eksport do Kalendarza Google z uzupełnionym tytułem, datą, miejscem i opisem.",
    ),
    tagline: L("Stop copying event details by hand.", "Koniec z ręcznym przepisywaniem wydarzeń."),
    links: {
      store: "https://chromewebstore.google.com/detail/facebook-to-google-calend/mideojkklbmcdnhmacmjiecpnanamedp",
      github: "https://github.com/kapsi1/facebook-google-calendar-event-exporter",
    },
    media: [{ type: "img", src: "/screenshots/facebook-extension.png", caption: L("Export dialog", "Okno eksportu") }],
    about: [
      L(
        "Facebook only lets you download an event as a calendar file or email it. The extension adds a third, native-looking option to that dialog: Export to Google Calendar.",
        "Facebook pozwala tylko pobrać wydarzenie jako plik kalendarza albo wysłać je mailem. Rozszerzenie dodaje w tym oknie trzecią opcję, wyglądającą jak natywna: eksport do Kalendarza Google.",
      ),
      L(
        "It takes the .ics link that Facebook generates, parses the file locally and opens a pre-filled Google Calendar event in a new tab. No account linking and no external server.",
        "Pobiera link .ics generowany przez Facebooka, parsuje plik lokalnie i otwiera w nowej karcie wypełnione wydarzenie w Kalendarzu Google. Bez łączenia kont i bez zewnętrznego serwera.",
      ),
    ],
    features: [
      [
        L("Export to Google Calendar", "Eksport do Kalendarza Google"),
        L(
          "Opens an event with title, date, time, location and description filled in",
          "Otwiera wydarzenie z uzupełnionym tytułem, datą, godziną, miejscem i opisem",
        ),
      ],
      [
        L("Native look", "Natywny wygląd"),
        L(
          "Blends into Facebook's dialog in both light and dark themes",
          "Wtapia się w okno Facebooka w jasnym i ciemnym motywie",
        ),
      ],
      [
        L("Multilingual interface", "Wiele języków interfejsu"),
        L(
          "Recognizes the export dialog in different Facebook languages",
          "Rozpoznaje okno eksportu w różnych wersjach językowych Facebooka",
        ),
      ],
      [
        L("Private by design", "Prywatność"),
        L(
          "Data is processed locally; the extension only has access to facebook.com",
          "Dane przetwarzane lokalnie; rozszerzenie ma dostęp tylko do facebook.com",
        ),
      ],
    ],
    tech: [
      [EXTENSION, ["Chrome Extensions (Manifest V3)", "TypeScript"]],
      [L("Tooling", "Narzędzia"), ["Vite", "Vitest", "Biome"]],
    ],
    meta: { role: SOLO, year: "2026", status: PUBLISHED },
  },
  {
    id: "chatgpt-back",
    category: "extension",
    title: "ChatGPT – Back to Last Position",
    kicker: L("Chrome extension", "Rozszerzenie Chrome"),
    short: L(
      "Restores your reading position after ChatGPT auto-scrolls to the bottom.",
      "Przywraca pozycję czytania po tym, jak ChatGPT przewinie stronę na dół.",
    ),
    seo: L(
      "Chrome extension that remembers where you were reading in ChatGPT and adds a button to jump back after it auto-scrolls to the bottom.",
      "Rozszerzenie Chrome, które zapamiętuje miejsce czytania w ChatGPT i dodaje przycisk powrotu po automatycznym przewinięciu na dół.",
    ),
    tagline: L("Never lose your place in a long answer again.", "Nie trać miejsca w długiej odpowiedzi."),
    links: {
      store: "https://chromewebstore.google.com/detail/chatgpt-–-back-to-last-po/npohdlibeffgfmaiojflcdhpopmglcck",
      github: "https://github.com/kapsi1/chatgpt-back-to-last-position-button",
    },
    media: [
      {
        type: "img",
        src: "/screenshots/chatgpt-extension.png",
        caption: L("Back button in the ChatGPT UI", "Przycisk powrotu w interfejsie ChatGPT"),
      },
    ],
    about: [
      L(
        "When you send a message, ChatGPT scrolls to the bottom of the conversation, and the place you were reading is gone. This extension remembers it and shows a button that takes you back.",
        "Po wysłaniu wiadomości ChatGPT przewija rozmowę na sam dół i czytany fragment znika z ekranu. Rozszerzenie je zapamiętuje i pokazuje przycisk, który do niego wraca.",
      ),
    ],
    features: [
      [
        L("Back button", "Przycisk powrotu"),
        L("Jump back to where you were reading", "Powrót do miejsca, w którym przerwano czytanie"),
      ],
      [
        L("Unobtrusive", "Nie przeszkadza"),
        L(
          "Appears only if you sent a message while reading above the bottom",
          "Pojawia się tylko, gdy wyślesz wiadomość, czytając wyżej niż koniec rozmowy",
        ),
      ],
      [
        L("Works with navigation", "Działa przy nawigacji"),
        L("Resets itself when you switch conversations", "Resetuje się po przejściu do innej rozmowy"),
      ],
    ],
    tech: [
      [EXTENSION, ["Chrome Extensions (Manifest V3)", "TypeScript"]],
      [L("Tooling", "Narzędzia"), ["Vite", "CRXJS"]],
    ],
    meta: { role: SOLO, year: "2026", status: PUBLISHED },
  },
  game({
    id: "snake",
    title: "Snake",
    play: "/snake.html",
    year: "2025",
    short: L("The classic snake game on HTML Canvas.", "Klasyczna gra w węża na HTML Canvas."),
    seo: L(
      "Snake in the browser, written from scratch in TypeScript on HTML Canvas: smooth interpolated movement, wrapping walls and a saved high score.",
      "Gra w węża w przeglądarce, napisana od zera w TypeScript na HTML Canvas: płynny ruch, przenikalne ściany i zapisywany rekord.",
    ),
    tagline: L(
      "The classic, with smooth movement between grid cells.",
      "Klasyk z płynnym ruchem między polami siatki.",
    ),
    about: [
      L(
        "The game logic ticks on a 15 × 15 grid, while rendering runs on every animation frame and interpolates the head and tail between ticks. The body is drawn as one continuous line with rounded corners, and walls wrap around to the other side.",
        "Logika gry działa w taktach na siatce 15 × 15, a rysowanie odbywa się w każdej klatce animacji i interpoluje głowę oraz ogon między taktami. Ciało to jedna ciągła linia z zaokrąglonymi zakrętami, a ściany przenoszą na drugą stronę.",
      ),
    ],
    features: [
      [
        L("Smooth animation", "Płynna animacja"),
        L("Interpolated movement with rounded turns", "Interpolowany ruch z zaokrąglonymi zakrętami"),
      ],
      [
        L("Wrapping walls", "Przenikalne ściany"),
        L("Leave one edge and come back from the opposite one", "Wyjdź jedną krawędzią i wróć przeciwną"),
      ],
      [L("High score", "Rekord"), L("Saved in the browser", "Zapisywany w przeglądarce")],
      [
        L("Keyboard controls", "Sterowanie klawiaturą"),
        L("Arrows or WASD, Space to pause", "Strzałki lub WASD, spacja pauzuje"),
      ],
    ],
  }),
  game({
    id: "tetris",
    title: "Tetris",
    play: "/tetris.html",
    year: "2025",
    short: L(
      "Falling blocks, line clears and increasing speed.",
      "Spadające klocki, czyszczenie linii i rosnące tempo.",
    ),
    seo: L(
      "Tetris in the browser, written from scratch in TypeScript on HTML Canvas: ghost piece, hard drop and speed that grows every 10 lines.",
      "Tetris w przeglądarce, napisany od zera w TypeScript na HTML Canvas: podgląd lądowania, szybkie opuszczanie i tempo rosnące co 10 linii.",
    ),
    tagline: L("A compact Tetris written from scratch.", "Zwięzły Tetris napisany od zera."),
    about: [
      L(
        "The board is a grid of colors drawn on a canvas, scaled to stay sharp on high-DPI screens. Piece rotation is done by rotating a small matrix, and a ghost outline shows where the current piece will land.",
        "Plansza to siatka kolorów rysowana na canvasie, skalowana tak, by była ostra na ekranach o dużej gęstości. Obrót klocka to obrót małej macierzy, a obrys pokazuje, gdzie bieżący klocek wyląduje.",
      ),
    ],
    features: [
      [L("Ghost piece", "Podgląd lądowania"), L("Shows where the piece will fall", "Pokazuje, gdzie spadnie klocek")],
      [
        L("Hard drop", "Natychmiastowe opuszczenie"),
        L("Send the piece straight down with one key", "Zrzuć klocek na dół jednym klawiszem"),
      ],
      [
        L("Increasing speed", "Rosnące tempo"),
        L("The game speeds up every 10 cleared lines", "Gra przyspiesza co 10 usuniętych linii"),
      ],
      [L("Keyboard controls", "Sterowanie klawiaturą"), L("Arrows or WASD", "Strzałki lub WASD")],
    ],
  }),
  game({
    id: "pacman",
    title: "Pacman",
    play: "/pacman/index.html",
    year: "2025",
    short: L("Maze, ghosts and original sounds.", "Labirynt, duchy i oryginalne dźwięki."),
    seo: L(
      "Pac-Man in the browser, written in TypeScript: four ghosts with their own AI, scatter and chase phases, tunnels and the original sounds.",
      "Pac-Man w przeglądarce, napisany w TypeScript: cztery duchy z własną AI, fazy rozproszenia i pościgu, tunele i oryginalne dźwięki.",
    ),
    tagline: L(
      "Faithful to the arcade original, down to the ghosts' quirks.",
      "Wierny automatowemu oryginałowi, łącznie z dziwactwami duchów.",
    ),
    about: [
      L(
        "Modelled on The Pac-Man Dossier: each of the four ghosts has its own targeting logic and they alternate between scatter and chase phases. It even reproduces the original's targeting bug that affects Pinky when Pac-Man faces up.",
        "Wzorowany na The Pac-Man Dossier: każdy z czterech duchów ma własną logikę celowania, a fazy rozproszenia i pościgu przeplatają się. Odtworzony jest nawet błąd oryginału w celowaniu Pinky, gdy Pac-Man patrzy w górę.",
      ),
    ],
    features: [
      [
        L("Ghost AI", "AI duchów"),
        L("Individual behaviour for Blinky, Pinky, Inky and Clyde", "Osobne zachowanie Blinky, Pinky, Inky i Clyde"),
      ],
      [
        L("Power pellets", "Energizery"),
        L(
          "Eat frightened ghosts for 200, 400, 800 and 1600 points",
          "Zjadaj przestraszone duchy za 200, 400, 800 i 1600 punktów",
        ),
      ],
      [
        L("Arcade details", "Detale z automatu"),
        L(
          "Tunnels, cornering, lives, extra life every 10,000 points",
          "Tunele, ścinanie zakrętów, życia, dodatkowe co 10 000 punktów",
        ),
      ],
      [L("Sound", "Dźwięk"), L("Original effects with a mute button", "Oryginalne efekty i przycisk wyciszenia")],
    ],
  }),
];

/** Technologies shown on cards. */
export const techNames = (project: Project): Text[] => project.tech.flatMap(([, items]) => items);

/** Link-preview image (og:image): a 1200×630 JPG per project, generated from the first screenshot into public/og/. */
export const previewImage = (project: Project): string => `/og/${project.id}.jpg`;
