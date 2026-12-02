export const languages = ["en", "pl"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";

/** Localized text. `placeholder` marks copy that still needs to be written (rendered highlighted). */
export type LocalizedText = { en: string; pl: string; placeholder?: boolean };
export type Text = string | LocalizedText;

export const L = (en: string, pl: string): LocalizedText => ({ en, pl });
export const P = (en: string, pl: string = en): LocalizedText => ({ en, pl, placeholder: true });

export const resolve = (value: Text, lang: Lang): string => (typeof value === "string" ? value : value[lang]);
export const isPlaceholder = (value: Text): boolean => typeof value !== "string" && value.placeholder === true;

/** Path with the language prefix; English is served without a prefix. `path` must start with "/". */
export const localePath = (lang: Lang, path = "/"): string => (lang === defaultLang ? path : `/${lang}${path}`);

export const ui = {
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
    meta_role: "Role",
    meta_year: "Year",
    meta_status: "Status",
    switch_language: "Przełącz na polski",
    meta_title: "Kamil Kapsiak - Software Engineer portfolio",
    meta_description:
      "Full-stack Software Engineer specializing in TypeScript, Node.js, and React. Portfolio featuring projects like SubTracker (subscription manager) and Snack (chat app).",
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
    meta_role: "Rola",
    meta_year: "Rok",
    meta_status: "Status",
    switch_language: "Switch to English",
    meta_title: "Kamil Kapsiak - Portfolio | Full-stack Software Engineer",
    meta_description:
      "Portfolio Kamila Kapsiaka, Full-stack Software Engineera specjalizującego się w TypeScript, Node.js i React. Zobacz moje projekty: SubTracker i Snack.",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["en"];
export const useT =
  (lang: Lang) =>
  (key: UiKey): string =>
    ui[lang][key];
