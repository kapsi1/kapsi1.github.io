import { L, P, type LocalizedText, type Text } from "../i18n/ui";

// Text values: a plain string (same in both languages), L(en, pl), or P(en, pl) for placeholder copy
// that still needs to be written. Placeholders are rendered highlighted so they are easy to spot.

export type Category = "app" | "extension" | "game";

export type Media =
  | { type: "img"; src: string; caption: Text }
  | { type: "video"; src: string; poster: string; caption: Text }
  | { type: "placeholder"; caption: Text };

export interface Project {
  id: string;
  category: Category;
  title: Text;
  kicker: Text;
  short: Text;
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
const YEAR = P("Year", "Rok");
const EXTENSION_TECH: [Text, Text[]][] = [
  [L("Extension", "Rozszerzenie"), [P("Chrome Extensions API"), P("JavaScript / TypeScript")]],
];

const game = (id: string, title: string, play: string, short: LocalizedText): Project => ({
  id,
  category: "game",
  title,
  kicker: L("Browser game", "Gra przeglądarkowa"),
  short,
  tagline: P(`What makes this ${title} implementation interesting`, `Co jest ciekawego w tej implementacji ${title}`),
  links: { play, github: `https://github.com/kapsi1/${id}` },
  media: [
    { type: "video", src: `/${id}.mp4`, poster: `/${id}.jpg`, caption: L("Gameplay", "Rozgrywka") },
    { type: "placeholder", caption: P("Additional screenshot", "Dodatkowy screenshot") },
  ],
  about: [
    P(
      `Short story of building ${title}: game loop, collision detection, rendering…`,
      "Krótka historia powstania: pętla gry, wykrywanie kolizji, renderowanie…",
    ),
  ],
  features: [
    [L("Playable in the browser", "Działa w przeglądarce"), L("No install, keyboard controls", "Bez instalacji, sterowanie klawiaturą")],
    [P("Feature", "Funkcja"), P("Description", "Opis")],
  ],
  tech: [["Stack", ["HTML Canvas", "CSS", "TypeScript"]]],
  meta: { year: YEAR, status: L("Playable", "Grywalna") },
});

export const projects: Project[] = [
  {
    id: "subtracker",
    category: "app",
    title: "SubTracker",
    kicker: L("Web app", "Aplikacja webowa"),
    short: L(
      "Subscription payment manager: dashboard, reminders, budgets and Google Calendar sync.",
      "Menedżer płatności za subskrypcje: panel, przypomnienia, budżety i synchronizacja z Kalendarzem Google.",
    ),
    tagline: L("All your recurring payments in one place.", "Wszystkie cykliczne płatności w jednym miejscu."),
    links: { live: "https://www.subtracker.cc", github: "https://github.com/kapsi1/subscription-tracker" },
    media: [
      { type: "img", src: "/subtracker.png", caption: L("Dashboard", "Panel główny") },
      { type: "placeholder", caption: P("Subscription list / edit form", "Lista subskrypcji / formularz edycji") },
      { type: "placeholder", caption: P("Notifications & calendar settings", "Ustawienia powiadomień i kalendarza") },
      { type: "placeholder", caption: P("Mobile / PWA view", "Widok mobilny / PWA") },
    ],
    about: [
      P(
        "Problem: why you built it — e.g. losing track of trials and renewals scattered across e-mails and bank statements.",
        "Problem: dlaczego powstał — np. gubienie okresów próbnych i odnowień rozrzuconych po mailach i wyciągach.",
      ),
      P(
        "Solution: dashboard with monthly cost overview, upcoming payments and reminders before renewal.",
        "Rozwiązanie: panel z miesięcznym podsumowaniem kosztów, nadchodzącymi płatnościami i przypomnieniami.",
      ),
      P(
        "Engineering highlights: background jobs with BullMQ, Google Calendar OAuth sync, E2E tests with Playwright.",
        "Ciekawostki techniczne: zadania w tle z BullMQ, synchronizacja z Kalendarzem Google przez OAuth, testy E2E w Playwright.",
      ),
    ],
    features: [
      [L("Interactive dashboard", "Interaktywny panel"), P("Monthly/yearly spend, charts, upcoming payments", "Wydatki miesięczne/roczne, wykresy, nadchodzące płatności")],
      [L("Smart subscription management", "Inteligentne zarządzanie subskrypcjami"), P("Billing cycles, categories, currencies", "Cykle rozliczeniowe, kategorie, waluty")],
      [L("Intelligent notifications", "Powiadomienia"), P("Reminders before renewal", "Przypomnienia przed odnowieniem")],
      [L("Google Calendar integration", "Integracja z Kalendarzem Google"), P("Payments appear as calendar events", "Płatności jako wydarzenia w kalendarzu")],
      [L("Budgeting & alerts", "Budżetowanie i alerty"), P("Set a budget, get warned when exceeded", "Ustaw budżet i dostań ostrzeżenie po jego przekroczeniu")],
      [L("Multi-language support", "Obsługa wielu języków"), P("English and Polish", "Angielski i polski")],
      [L("PWA & mobile ready", "PWA i wsparcie urządzeń mobilnych"), P("Installable, works on phones", "Instalowalna, działa na telefonach")],
      [L("Secure authentication", "Bezpieczne uwierzytelnianie"), P("Describe the auth methods", "Opisz metody logowania")],
    ],
    tech: [
      ["Frontend", ["Next.js", "Tailwind CSS", "TanStack Query"]],
      ["Backend", ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "BullMQ"]],
      [L("Tooling & infra", "Narzędzia i infrastruktura"), ["Playwright", "Docker", "Docker Compose"]],
    ],
    meta: { role: P("Solo — design & full-stack", "Samodzielnie — projekt i full-stack"), year: YEAR, status: LIVE },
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
    tagline: P("A lightweight Slack-style chat built from scratch.", "Lekki komunikator w stylu Slacka napisany od zera."),
    links: { live: "https://snack-six.vercel.app", github: "https://github.com/kapsi1/Srack" },
    media: [
      { type: "img", src: "/snack2.png", caption: L("Channel view", "Widok kanału") },
      { type: "placeholder", caption: P("Direct messages", "Wiadomości prywatne") },
      { type: "placeholder", caption: P("Video call", "Połączenie wideo") },
    ],
    about: [
      P("What Snack is and why you built it.", "Czym jest Snack i dlaczego powstał."),
      P(
        "Technical challenges: Socket.io event model, WebRTC signalling, file storage.",
        "Wyzwania techniczne: model zdarzeń Socket.io, sygnalizacja WebRTC, przechowywanie plików.",
      ),
    ],
    features: [
      [L("Real-time messaging", "Wiadomości w czasie rzeczywistym"), P("Channels with live updates via WebSockets", "Kanały aktualizowane na żywo przez WebSockety")],
      [L("Direct messaging", "Wiadomości bezpośrednie"), P("1:1 conversations", "Rozmowy 1:1")],
      [L("File uploads", "Przesyłanie plików"), P("Images and attachments in chat", "Obrazy i załączniki w czacie")],
      [L("Audio and video calls", "Połączenia audio i wideo"), P("Peer-to-peer via WebRTC", "Peer-to-peer przez WebRTC")],
    ],
    tech: [
      ["Frontend", ["React", "Tailwind CSS"]],
      ["Backend", ["Node.js", "Socket.io", "PostgreSQL"]],
      ["Realtime", ["WebRTC"]],
    ],
    meta: { role: SOLO, year: YEAR, status: L("Live demo", "Demo online") },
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
    tagline: L("Fly through every color a true-color display can show.", "Przeleć przez każdy kolor, jaki pokaże ekran true-color."),
    links: { live: "/colors/index.html" },
    media: [
      { type: "img", src: "/colors/1.jpg", caption: L("RGB cube lattice", "Sześcian RGB") },
      { type: "img", src: "/colors/2.jpg", caption: L("HSL model", "Model HSL") },
      { type: "img", src: "/colors/3.jpg", caption: L("HSV model", "Model HSV") },
      { type: "img", src: "/colors/4.jpg", caption: L("Close-up", "Zbliżenie") },
    ],
    about: [
      L(
        "An interactive WebGL2 flythrough of the complete RGB/HSL/HSV color space, rendered as a 256 × 256 × 256 lattice of colored spheres, or a cylinder of spheres — one for every one of the 16,777,216 (256³) colors a true-color display can show.",
        "Interaktywny przelot WebGL2 przez pełną przestrzeń kolorów RGB/HSL/HSV, wyrenderowaną jako siatka 256 × 256 × 256 kolorowych kul albo cylinder — jedna kula dla każdego z 16 777 216 (256³) kolorów, jakie może wyświetlić ekran true-color.",
      ),
      P(
        "How rendering 16.7M instances stays smooth: instancing, LOD, culling…",
        "Jak renderowanie 16,7 mln instancji pozostaje płynne: instancing, LOD, culling…",
      ),
    ],
    features: [
      [P("Free-fly camera", "Swobodna kamera"), P("Describe the controls", "Opisz sterowanie")],
      [L("Three color models", "Trzy modele barw"), L("RGB cube, HSL and HSV cylinders", "Sześcian RGB, cylindry HSL i HSV")],
      [L("16.7M instances", "16,7 mln instancji"), L("Rendered in real time in the browser", "Renderowane w czasie rzeczywistym w przeglądarce")],
    ],
    tech: [
      [L("Graphics", "Grafika"), ["WebGL2", "GLSL"]],
      [L("Language", "Język"), [P("TypeScript")]],
    ],
    meta: { role: SOLO, year: YEAR, status: LIVE },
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
    tagline: L("Stop copying event details by hand.", "Koniec z ręcznym przepisywaniem wydarzeń."),
    links: {
      store: "https://chromewebstore.google.com/detail/facebook-to-google-calend/mideojkklbmcdnhmacmjiecpnanamedp",
      github: "https://github.com/kapsi1/facebook-google-calendar-event-exporter",
    },
    media: [
      { type: "img", src: "/screenshots/facebook-extension.png", caption: L("Export dialog", "Okno eksportu") },
      { type: "placeholder", caption: P("Button on a Facebook event page", "Przycisk na stronie wydarzenia") },
    ],
    about: [
      P(
        "How it works: reads the event title, date, place and description and exports it in the format you choose.",
        "Jak działa: odczytuje tytuł, datę, miejsce i opis wydarzenia i eksportuje je w wybranej formie.",
      ),
    ],
    features: [
      [L("Export to Google Calendar", "Eksport do Kalendarza Google"), P("Opens a pre-filled Google Calendar event", "Otwiera wypełnione wydarzenie w Kalendarzu Google")],
      [L("Add to calendar", "Dodaj do kalendarza"), P("Describe what this option does (e.g. .ics file)", "Opisz, co robi ta opcja (np. plik .ics)")],
      [L("Send to email", "Wyślij e-mailem"), P("Describe what this option does", "Opisz, co robi ta opcja")],
    ],
    tech: EXTENSION_TECH,
    meta: { year: YEAR, status: PUBLISHED },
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
    tagline: L("Never lose your place in a long answer again.", "Nie trać miejsca w długiej odpowiedzi."),
    links: {
      store: "https://chromewebstore.google.com/detail/chatgpt-–-back-to-last-po/npohdlibeffgfmaiojflcdhpopmglcck",
      github: "https://github.com/kapsi1/chatgpt-back-to-last-position-button",
    },
    media: [{ type: "img", src: "/screenshots/chatgpt-extension.png", caption: L("Back button in the ChatGPT UI", "Przycisk powrotu w interfejsie ChatGPT") }],
    about: [
      L(
        "If you type a message to ChatGPT, it scrolls the page to the bottom and you lose your reading position. This extension adds a button to go back to that position.",
        "Po wysłaniu wiadomości do ChatGPT strona przewija się na dół, przez co tracisz pozycję czytania. To rozszerzenie dodaje przycisk powrotu do poprzedniej pozycji.",
      ),
    ],
    features: [
      [L("Back button", "Przycisk powrotu"), L("Jump to where you were reading", "Wróć do miejsca, w którym czytałeś")],
      [P("Unobtrusive", "Nie przeszkadza"), P("Appears only when needed", "Pojawia się tylko, gdy jest potrzebny")],
    ],
    tech: EXTENSION_TECH,
    meta: { year: YEAR, status: PUBLISHED },
  },
  game("snake", "Snake", "/snake.html", L("The classic snake game on HTML Canvas.", "Klasyczny wąż na HTML Canvas.")),
  game("tetris", "Tetris", "/tetris.html", L("Falling blocks, line clears and levels.", "Spadające klocki, czyszczenie linii i poziomy.")),
  game("pacman", "Pacman", "/pacman/index.html", L("Maze, ghosts and original sounds.", "Labirynt, duchy i oryginalne dźwięki.")),
];

/** Technologies shown on cards: real values only, placeholders skipped. */
export const techNames = (project: Project): Text[] =>
  project.tech.flatMap(([, items]) => items).filter((item) => typeof item === "string" || !item.placeholder);

/** Image used for social previews (og:image). */
export const previewImage = (project: Project): string => {
  const media = project.media.find((m) => m.type !== "placeholder");
  if (media?.type === "img") return media.src;
  if (media?.type === "video") return media.poster;
  return "/subtracker.png";
};
