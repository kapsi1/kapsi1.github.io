const translations = {
  en: {
    subtitle: "Full-stack Software Engineer",
    download_cv: "Download CV",
    my_projects: "My Projects",
    filter_label: "Filter projects",
    filter_all: "All",
    filter_app: "Apps",
    filter_extension: "Extensions",
    filter_game: "Games",
    group_app: "Applications",
    group_extension: "Browser extensions",
    group_game: "Classic games I coded for fun",
    details: "Details →",
    all_projects: "← All projects",
    prev: "← Prev",
    next: "Next →",
    live_demo: "Live demo",
    play: "Play",
    store: "Chrome Web Store",
    about: "About",
    features: "Features",
    tech_stack: "Tech stack",
    project_info: "Project info",
    show: "Show",
    meta_title: "Kamil Kapsiak - Software Engineer",
    meta_description: "Full-stack Software Engineer specializing in TypeScript, Node.js, and React. Portfolio featuring projects like SubTracker and Snack."
  },
  pl: {
    subtitle: "Full-stack Software Engineer",
    download_cv: "Pobierz CV",
    my_projects: "Moje projekty",
    filter_label: "Filtruj projekty",
    filter_all: "Wszystkie",
    filter_app: "Aplikacje",
    filter_extension: "Rozszerzenia",
    filter_game: "Gry",
    group_app: "Aplikacje",
    group_extension: "Rozszerzenia do przeglądarek",
    group_game: "Klasyczne gry, które napisałem dla zabawy",
    details: "Szczegóły →",
    all_projects: "← Wszystkie projekty",
    prev: "← Poprzedni",
    next: "Następny →",
    live_demo: "Zobacz demo",
    play: "Zagraj",
    store: "Chrome Web Store",
    about: "O projekcie",
    features: "Funkcje",
    tech_stack: "Technologie",
    project_info: "Informacje",
    show: "Pokaż",
    meta_title: "Kamil Kapsiak - Portfolio | Full-stack Software Engineer",
    meta_description: "Portfolio Kamila Kapsiaka, Full-stack Software Engineera specjalizującego się w TypeScript, Node.js i React. Zobacz moje projekty: SubTracker i Snack."
  }
};

const flags = {
  pl: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxMCI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjZmZmIi8+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjUiIHk9IjUiIGZpbGw9IiNkYzE0M2MiLz48L3N2Zz4=",
  en: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MCAzMCI+PGNsaXBQYXRoIGlkPSJzIj48cGF0aCBkPSJNMCwwIHYzMCBoNjAgdi0zMCB6Ii8+PC9jbGlwUGF0aD48cGF0aCBkPSJNMCwwIHYzMCBoNjAgdi0zMCB6IiBmaWxsPSIjMDEyMTY5Ii8+PHBhdGggZD0iTTAsMCBMNjAsMzAgTTYwLDAgTDAsMzAiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI2Ii8+PHBhdGggZD0iTTAsMCBMNjAsMzAgTTYwLDAgTDAsMzAiIHN0cm9rZT0iI0M4MTAyRSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZD0iTTMwLDAgdjMwIE0wLDE1IGg2MCIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEwIi8+PHBhdGggZD0iTTMwLDAgdjMwIE0wLDE1IGg2MCIgc3Ryb2tlPSIjQzgxMDJFIiBzdHJva2Utd2lkdGg9IjYiLz48L3N2Zz4="
};

let currentLang = localStorage.getItem('language') || 'en';

Object.assign(translations.en, { meta_role: "Role", meta_year: "Year", meta_status: "Status" });
Object.assign(translations.pl, { meta_role: "Rola", meta_year: "Rok", meta_status: "Status" });

// ---------- Project data ----------
// Text values: a plain string (same in both languages), L(en, pl), or P(en, pl) for placeholder copy
// that still needs to be written. Placeholders render with the `.placeholder` class so they are easy to spot.
const L = (en, pl) => ({ en, pl });
const P = (en, pl = en) => ({ en, pl, placeholder: true });

const LIVE = L("Live", "Online");
const PUBLISHED = L("Published", "Opublikowane");
const SOLO = L("Solo", "Samodzielnie");

const projects = [
  {
    id: "subtracker",
    category: "app",
    title: "SubTracker",
    kicker: L("Web app", "Aplikacja webowa"),
    short: L(
      "Subscription payment manager: dashboard, reminders, budgets and Google Calendar sync.",
      "Menedżer płatności za subskrypcje: panel, przypomnienia, budżety i synchronizacja z Kalendarzem Google."
    ),
    tagline: L("All your recurring payments in one place.", "Wszystkie cykliczne płatności w jednym miejscu."),
    links: { live: "https://www.subtracker.cc", github: "https://github.com/kapsi1/subscription-tracker" },
    media: [
      { type: "img", src: "./subtracker.png", caption: L("Dashboard", "Panel główny") },
      { type: "placeholder", caption: P("Subscription list / edit form", "Lista subskrypcji / formularz edycji") },
      { type: "placeholder", caption: P("Notifications & calendar settings", "Ustawienia powiadomień i kalendarza") },
      { type: "placeholder", caption: P("Mobile / PWA view", "Widok mobilny / PWA") }
    ],
    about: [
      P(
        "Problem: why you built it — e.g. losing track of trials and renewals scattered across e-mails and bank statements.",
        "Problem: dlaczego powstał — np. gubienie okresów próbnych i odnowień rozrzuconych po mailach i wyciągach."
      ),
      P(
        "Solution: dashboard with monthly cost overview, upcoming payments and reminders before renewal.",
        "Rozwiązanie: panel z miesięcznym podsumowaniem kosztów, nadchodzącymi płatnościami i przypomnieniami."
      ),
      P(
        "Engineering highlights: background jobs with BullMQ, Google Calendar OAuth sync, E2E tests with Playwright.",
        "Ciekawostki techniczne: zadania w tle z BullMQ, synchronizacja z Kalendarzem Google przez OAuth, testy E2E w Playwright."
      )
    ],
    features: [
      [L("Interactive dashboard", "Interaktywny panel"), P("Monthly/yearly spend, charts, upcoming payments", "Wydatki miesięczne/roczne, wykresy, nadchodzące płatności")],
      [L("Smart subscription management", "Inteligentne zarządzanie subskrypcjami"), P("Billing cycles, categories, currencies", "Cykle rozliczeniowe, kategorie, waluty")],
      [L("Intelligent notifications", "Powiadomienia"), P("Reminders before renewal", "Przypomnienia przed odnowieniem")],
      [L("Google Calendar integration", "Integracja z Kalendarzem Google"), P("Payments appear as calendar events", "Płatności jako wydarzenia w kalendarzu")],
      [L("Budgeting & alerts", "Budżetowanie i alerty"), P("Set a budget, get warned when exceeded", "Ustaw budżet i dostań ostrzeżenie po jego przekroczeniu")],
      [L("Multi-language support", "Obsługa wielu języków"), P("English and Polish", "Angielski i polski")],
      [L("PWA & mobile ready", "PWA i wsparcie urządzeń mobilnych"), P("Installable, works on phones", "Instalowalna, działa na telefonach")],
      [L("Secure authentication", "Bezpieczne uwierzytelnianie"), P("Describe the auth methods", "Opisz metody logowania")]
    ],
    tech: [
      ["Frontend", ["Next.js", "Tailwind CSS", "TanStack Query"]],
      ["Backend", ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "BullMQ"]],
      [L("Tooling & infra", "Narzędzia i infrastruktura"), ["Playwright", "Docker", "Docker Compose"]]
    ],
    meta: { role: P("Solo — design & full-stack", "Samodzielnie — projekt i full-stack"), year: P("Year"), status: LIVE }
  },
  {
    id: "snack",
    category: "app",
    title: "Snack",
    kicker: L("Web app", "Aplikacja webowa"),
    short: L(
      "Real-time chat with direct messages, file uploads and audio/video calls.",
      "Komunikator w czasie rzeczywistym z wiadomościami prywatnymi, plikami i połączeniami audio/wideo."
    ),
    tagline: P("A lightweight Slack-style chat built from scratch.", "Lekki komunikator w stylu Slacka napisany od zera."),
    links: { live: "https://snack-six.vercel.app", github: "https://github.com/kapsi1/Srack" },
    media: [
      { type: "img", src: "./snack2.png", caption: L("Channel view", "Widok kanału") },
      { type: "placeholder", caption: P("Direct messages", "Wiadomości prywatne") },
      { type: "placeholder", caption: P("Video call", "Połączenie wideo") }
    ],
    about: [
      P("What Snack is and why you built it.", "Czym jest Snack i dlaczego powstał."),
      P(
        "Technical challenges: Socket.io event model, WebRTC signalling, file storage.",
        "Wyzwania techniczne: model zdarzeń Socket.io, sygnalizacja WebRTC, przechowywanie plików."
      )
    ],
    features: [
      [L("Real-time messaging", "Wiadomości w czasie rzeczywistym"), P("Channels with live updates via WebSockets", "Kanały aktualizowane na żywo przez WebSockety")],
      [L("Direct messaging", "Wiadomości bezpośrednie"), P("1:1 conversations", "Rozmowy 1:1")],
      [L("File uploads", "Przesyłanie plików"), P("Images and attachments in chat", "Obrazy i załączniki w czacie")],
      [L("Audio and video calls", "Połączenia audio i wideo"), P("Peer-to-peer via WebRTC", "Peer-to-peer przez WebRTC")]
    ],
    tech: [
      ["Frontend", ["React", "Tailwind CSS"]],
      ["Backend", ["Node.js", "Socket.io", "PostgreSQL"]],
      ["Realtime", ["WebRTC"]]
    ],
    meta: { role: SOLO, year: P("Year"), status: L("Live demo", "Demo online") }
  },
  {
    id: "colors",
    category: "app",
    title: L("16,777,216 colors", "16 777 216 kolorów"),
    kicker: L("WebGL experiment", "Eksperyment WebGL"),
    short: L(
      "Interactive WebGL2 flythrough of the full RGB / HSL / HSV color space — one sphere per color.",
      "Interaktywny przelot WebGL2 przez pełną przestrzeń barw RGB / HSL / HSV — jedna kula na każdy kolor."
    ),
    tagline: L("Fly through every color a true-color display can show.", "Przeleć przez każdy kolor, jaki pokaże ekran true-color."),
    links: { live: "./colors/index.html" },
    media: [
      { type: "img", src: "./colors/1.jpg", caption: L("RGB cube lattice", "Sześcian RGB") },
      { type: "img", src: "./colors/2.jpg", caption: L("HSL model", "Model HSL") },
      { type: "img", src: "./colors/3.jpg", caption: L("HSV model", "Model HSV") },
      { type: "img", src: "./colors/4.jpg", caption: L("Close-up", "Zbliżenie") }
    ],
    about: [
      L(
        "An interactive WebGL2 flythrough of the complete RGB/HSL/HSV color space, rendered as a 256 × 256 × 256 lattice of colored spheres, or a cylinder of spheres — one for every one of the 16,777,216 (256³) colors a true-color display can show.",
        "Interaktywny przelot WebGL2 przez pełną przestrzeń kolorów RGB/HSL/HSV, wyrenderowaną jako siatka 256 × 256 × 256 kolorowych kul albo cylinder — jedna kula dla każdego z 16 777 216 (256³) kolorów, jakie może wyświetlić ekran true-color."
      ),
      P(
        "How rendering 16.7M instances stays smooth: instancing, LOD, culling…",
        "Jak renderowanie 16,7 mln instancji pozostaje płynne: instancing, LOD, culling…"
      )
    ],
    features: [
      [P("Free-fly camera", "Swobodna kamera"), P("Describe the controls", "Opisz sterowanie")],
      [L("Three color models", "Trzy modele barw"), L("RGB cube, HSL and HSV cylinders", "Sześcian RGB, cylindry HSL i HSV")],
      [L("16.7M instances", "16,7 mln instancji"), L("Rendered in real time in the browser", "Renderowane w czasie rzeczywistym w przeglądarce")]
    ],
    tech: [
      [L("Graphics", "Grafika"), ["WebGL2", "GLSL"]],
      [L("Language", "Język"), [P("TypeScript")]]
    ],
    meta: { role: SOLO, year: P("Year"), status: LIVE }
  },
  {
    id: "fb-calendar",
    category: "extension",
    title: "Facebook to Google Calendar Exporter",
    kicker: L("Chrome extension", "Rozszerzenie Chrome"),
    short: L(
      "One-click export of Facebook events to Google Calendar.",
      "Eksport wydarzeń z Facebooka do Kalendarza Google jednym kliknięciem."
    ),
    tagline: L("Stop copying event details by hand.", "Koniec z ręcznym przepisywaniem wydarzeń."),
    links: {
      store: "https://chromewebstore.google.com/detail/facebook-to-google-calend/mideojkklbmcdnhmacmjiecpnanamedp",
      github: "https://github.com/kapsi1/facebook-google-calendar-event-exporter"
    },
    media: [
      { type: "placeholder", caption: P("Button on a Facebook event page", "Przycisk na stronie wydarzenia") },
      { type: "placeholder", caption: P("Pre-filled Google Calendar event", "Wypełnione wydarzenie w Kalendarzu Google") }
    ],
    about: [
      P(
        "How it works: reads the event title, date, place and description and opens a pre-filled Google Calendar form.",
        "Jak działa: odczytuje tytuł, datę, miejsce i opis wydarzenia i otwiera wypełniony formularz Kalendarza Google."
      )
    ],
    features: [
      [L("One-click export", "Eksport jednym kliknięciem"), L("Adds a button to Facebook event pages", "Dodaje przycisk na stronach wydarzeń")],
      [L("Pre-filled details", "Wypełnione dane"), P("Title, time, location, description", "Tytuł, czas, miejsce, opis")]
    ],
    tech: [[L("Extension", "Rozszerzenie"), [P("Chrome Extensions API"), P("JavaScript / TypeScript")]]],
    meta: { year: P("Year"), status: PUBLISHED }
  },
  {
    id: "chatgpt-back",
    category: "extension",
    title: "ChatGPT – Back to Last Position",
    kicker: L("Chrome extension", "Rozszerzenie Chrome"),
    short: L(
      "Restores your reading position after ChatGPT auto-scrolls to the bottom.",
      "Przywraca pozycję czytania po tym, jak ChatGPT przewinie stronę na dół."
    ),
    tagline: L("Never lose your place in a long answer again.", "Nie trać miejsca w długiej odpowiedzi."),
    links: {
      store: "https://chromewebstore.google.com/detail/chatgpt-–-back-to-last-po/npohdlibeffgfmaiojflcdhpopmglcck",
      github: "https://github.com/kapsi1/chatgpt-back-to-last-position-button"
    },
    media: [{ type: "placeholder", caption: P("Back button in the ChatGPT UI", "Przycisk powrotu w interfejsie ChatGPT") }],
    about: [
      L(
        "If you type a message to ChatGPT, it scrolls the page to the bottom and you lose your reading position. This extension adds a button to go back to that position.",
        "Po wysłaniu wiadomości do ChatGPT strona przewija się na dół, przez co tracisz pozycję czytania. To rozszerzenie dodaje przycisk powrotu do poprzedniej pozycji."
      )
    ],
    features: [
      [L("Back button", "Przycisk powrotu"), L("Jump to where you were reading", "Wróć do miejsca, w którym czytałeś")],
      [P("Unobtrusive", "Nie przeszkadza"), P("Appears only when needed", "Pojawia się tylko, gdy jest potrzebny")]
    ],
    tech: [[L("Extension", "Rozszerzenie"), [P("Chrome Extensions API"), P("JavaScript / TypeScript")]]],
    meta: { year: P("Year"), status: PUBLISHED }
  },
  ...[
    ["snake", "Snake", "./snake.html", L("The classic snake game on HTML Canvas.", "Klasyczny wąż na HTML Canvas.")],
    ["tetris", "Tetris", "./tetris.html", L("Falling blocks, line clears and levels.", "Spadające klocki, czyszczenie linii i poziomy.")],
    ["pacman", "Pacman", "./pacman/index.html", L("Maze, ghosts and original sounds.", "Labirynt, duchy i oryginalne dźwięki.")]
  ].map(([id, title, play, short]) => ({
    id,
    category: "game",
    title,
    kicker: L("Browser game", "Gra przeglądarkowa"),
    short,
    tagline: P(`What makes this ${title} implementation interesting`, `Co jest ciekawego w tej implementacji ${title}`),
    links: { play, github: `https://github.com/kapsi1/${id}` },
    media: [
      { type: "video", src: `./${id}.mp4`, poster: `./${id}.jpg`, caption: L("Gameplay", "Rozgrywka") },
      { type: "placeholder", caption: P("Additional screenshot", "Dodatkowy screenshot") }
    ],
    about: [
      P(
        `Short story of building ${title}: game loop, collision detection, rendering…`,
        `Krótka historia powstania: pętla gry, wykrywanie kolizji, renderowanie…`
      )
    ],
    features: [
      [L("Playable in the browser", "Działa w przeglądarce"), L("No install, keyboard controls", "Bez instalacji, sterowanie klawiaturą")],
      [P("Feature"), P("Description", "Opis")]
    ],
    tech: [["Stack", ["HTML Canvas", "CSS", "TypeScript"]]],
    meta: { year: P("Year"), status: L("Playable", "Grywalna") }
  }))
];

const groups = ["app", "extension", "game"];

// ---------- Helpers ----------
const t = (key) => translations[currentLang][key] ?? key;
const text = (value) => (typeof value === "object" && value !== null ? value[currentLang] : value) ?? "";
const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const html = (value) =>
  value?.placeholder ? `<span class="placeholder">${esc(text(value))}</span>` : esc(text(value));
const isExternal = (url) => /^https?:/.test(url);
const linkAttrs = (url) => (isExternal(url) ? 'target="_blank" rel="noopener noreferrer"' : 'target="_blank"');
const techNames = (p) => p.tech.flatMap(([, items]) => items).filter((i) => !i.placeholder);

const placeholderBox = (caption) => `
  <div class="ph">
    <div>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/></svg>
      ${caption ? `<div>${esc(text(caption))}</div>` : ""}
    </div>
  </div>`;

function track(event, params) {
  if (typeof gtag === "function") gtag("event", event, params);
}

const view = document.getElementById("view");
const lightbox = document.getElementById("lightbox");
let filter = "all";

function animateView() {
  view.classList.remove("fade-in");
  void view.offsetWidth;
  view.classList.add("fade-in");
}

// ---------- List view ----------
function cardThumb(p) {
  const m = p.media[0];
  if (m.type === "img") return `<img src="${m.src}" alt="" loading="lazy">`;
  if (m.type === "video")
    return `<video src="${m.src}" poster="${m.poster}" muted loop playsinline preload="none"></video>`;
  return placeholderBox(m.caption);
}

function card(p) {
  const tech = techNames(p);
  return `
    <a class="card" href="#/${p.id}">
      <div class="thumb">${cardThumb(p)}<span class="badge">${esc(text(p.kicker))}</span></div>
      <div class="body">
        <h3>${esc(text(p.title))}</h3>
        <p>${html(p.short)}</p>
        <div class="foot">
          <div class="tags">
            ${tech.slice(0, 3).map((name) => `<span class="tag">${esc(name)}</span>`).join("")}
            ${tech.length > 3 ? `<span class="tag">+${tech.length - 3}</span>` : ""}
          </div>
          <span class="more">${t("details")}</span>
        </div>
      </div>
    </a>`;
}

function renderList() {
  const visible = groups.filter((g) => filter === "all" || filter === g);
  view.innerHTML = `
    <div class="list-header">
      <h2>${t("my_projects")} <a href="https://github.com/kapsi1" target="_blank" rel="noopener noreferrer">GitHub ↗</a></h2>
      <div class="filters" role="group" aria-label="${t("filter_label")}">
        ${["all", ...groups]
          .map((k) => `<button class="chip-btn" data-filter="${k}" aria-pressed="${filter === k}">${t(`filter_${k}`)}</button>`)
          .join("")}
      </div>
    </div>
    ${visible
      .map(
        (g) => `
      <h3 class="group-title">${t(`group_${g}`)}</h3>
      <div class="grid">${projects.filter((p) => p.category === g).map(card).join("")}</div>`
      )
      .join("")}`;

  for (const btn of view.querySelectorAll("[data-filter]")) {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      renderList();
    });
  }
  for (const c of view.querySelectorAll(".card")) {
    const video = c.querySelector("video");
    if (!video) continue;
    c.addEventListener("mouseenter", () => video.play().catch(() => {}));
    c.addEventListener("mouseleave", () => video.pause());
  }
}

// ---------- Detail view ----------
function actionButtons(p) {
  const { live, play, store, github } = p.links;
  const primary = live ? [live, t("live_demo")] : play ? [play, t("play")] : store ? [store, t("store")] : null;
  return `
    ${primary ? `<a class="btn primary" href="${primary[0]}" ${linkAttrs(primary[0])}>${primary[1]} ↗</a>` : ""}
    ${github ? `<a class="btn" href="${github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}`;
}

function mediaThumb(m) {
  if (m.type === "img") return `<img src="${m.src}" alt="">`;
  if (m.type === "video") return `<img src="${m.poster}" alt="">`;
  return placeholderBox();
}

function renderDetail(p) {
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  view.innerHTML = `
    <div class="crumbs">
      <a class="back" href="#/">${t("all_projects")}</a>
      <nav class="pager">
        <a href="#/${prev.id}" title="${esc(text(prev.title))}">${t("prev")}</a>
        <a href="#/${next.id}" title="${esc(text(next.title))}">${t("next")}</a>
      </nav>
    </div>

    <div class="d-head">
      <div>
        <div class="kicker">${esc(text(p.kicker))}</div>
        <h2>${esc(text(p.title))}</h2>
        <p class="tagline">${html(p.tagline)}</p>
      </div>
      <div class="d-actions">${actionButtons(p)}</div>
    </div>

    <div class="gallery">
      <div class="stage" id="stage"></div>
      <div class="caption" id="caption"></div>
      ${
        p.media.length > 1
          ? `<div class="thumbs">${p.media
              .map((m, k) => `<button data-media="${k}" aria-label="${t("show")}: ${esc(text(m.caption))}">${mediaThumb(m)}</button>`)
              .join("")}</div>`
          : ""
      }
    </div>

    <div class="d-grid">
      <div>
        <section class="d-section prose">
          <h3>${t("about")}</h3>
          ${p.about.map((para) => `<p>${html(para)}</p>`).join("")}
        </section>
        <section class="d-section">
          <h3>${t("features")}</h3>
          <ul class="features">
            ${p.features.map(([name, desc]) => `<li><strong class="f-name">${html(name)}</strong><p class="f-desc">${html(desc)}</p></li>`).join("")}
          </ul>
        </section>
      </div>
      <aside class="aside">
        <div class="box">
          <h3>${t("tech_stack")}</h3>
          ${p.tech
            .map(
              ([group, items]) => `
            <div class="tech-group">
              <h4>${esc(text(group))}</h4>
              <div class="tags">${items.map((name) => `<span class="tag">${html(name)}</span>`).join("")}</div>
            </div>`
            )
            .join("")}
        </div>
        <div class="box">
          <h3>${t("project_info")}</h3>
          <dl class="meta">
            ${Object.entries(p.meta).map(([k, v]) => `<dt>${t(`meta_${k}`)}</dt><dd>${html(v)}</dd>`).join("")}
          </dl>
        </div>
      </aside>
    </div>`;

  for (const btn of view.querySelectorAll("[data-media]")) {
    btn.addEventListener("click", () => showMedia(p, Number(btn.dataset.media)));
  }
  showMedia(p, 0);
}

function showMedia(p, index) {
  const m = p.media[index];
  const stage = document.getElementById("stage");
  const caption = text(m.caption);
  if (m.type === "img") {
    stage.innerHTML = `<img src="${m.src}" alt="${esc(caption)}">`;
    stage.onclick = () => {
      lightbox.querySelector("img").src = m.src;
      lightbox.querySelector("img").alt = caption;
      lightbox.showModal();
    };
  } else {
    stage.innerHTML =
      m.type === "video"
        ? `<video src="${m.src}" poster="${m.poster}" autoplay muted loop playsinline controls></video>`
        : placeholderBox(m.caption);
    stage.onclick = null;
  }
  stage.classList.toggle("zoomable", m.type === "img");
  document.getElementById("caption").innerHTML = html(m.caption);
  for (const btn of view.querySelectorAll("[data-media]")) {
    btn.setAttribute("aria-current", String(Number(btn.dataset.media) === index));
  }
}

lightbox.addEventListener("click", () => lightbox.close());

// ---------- Router ----------
let lastRoute = null;

function route() {
  const id = location.hash.replace(/^#\/?/, "");
  const project = projects.find((p) => p.id === id);
  const changed = lastRoute !== (project?.id ?? "");
  lastRoute = project?.id ?? "";

  if (project) {
    renderDetail(project);
    document.title = `${text(project.title)} - Kamil Kapsiak`;
    if (changed) track("view_project", { project: project.id });
  } else {
    renderList();
    document.title = t("meta_title");
  }

  if (changed) {
    view.scrollTop = 0;
    if (project) document.querySelector(".right-column").scrollIntoView({ block: "start" });
    animateView();
  }
}

window.addEventListener("hashchange", route);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lastRoute && !lightbox.open) location.hash = "#/";
});

// ---------- Language ----------
function updateContent() {
  document.documentElement.lang = currentLang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
  }

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.querySelector("span").textContent = currentLang.toUpperCase();
    toggleBtn.querySelector("img").src = flags[currentLang];
    toggleBtn.querySelector("img").alt = currentLang === "pl" ? "Polish" : "English";
  }

  // Update meta tags for SEO
  const metaTitle = translations[currentLang].meta_title;
  const metaDescription = translations[currentLang].meta_description;
  for (const selector of ['meta[property="og:title"]', 'meta[property="twitter:title"]']) {
    document.querySelector(selector)?.setAttribute("content", metaTitle);
  }
  for (const selector of [
    'meta[name="description"]',
    'meta[property="og:description"]',
    'meta[property="twitter:description"]'
  ]) {
    document.querySelector(selector)?.setAttribute("content", metaDescription);
  }

  route();

  // Remove the no-flash style if it exists
  const earlyStyle = document.getElementById("early-hide");
  if (earlyStyle) {
    earlyStyle.remove();
    document.body.style.visibility = "visible";
  }
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "pl" : "en";
  localStorage.setItem("language", currentLang);
  updateContent();
  track("language_toggle", { language: currentLang });
});

updateContent();
