export const languages = ["en", "pl"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";

/** Text in both languages. */
export type LocalizedText = { en: string; pl: string };
export type Text = string | LocalizedText;

export const L = (en: string, pl: string): LocalizedText => ({ en, pl });

export const resolve = (value: Text, lang: Lang): string => (typeof value === "string" ? value : value[lang]);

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
    image_prev: "Previous image",
    image_next: "Next image",
    image_close: "Close",
    social_links: "Social links",
    linkedin_profile: "LinkedIn profile",
    github_profile: "GitHub profile",
    email_me: "Email me",
    not_found_title: "Page not found",
    not_found_text: "This page doesn't exist or has moved.",
    not_found_back: "← Back to projects",
    meta_role: "Role",
    meta_year: "Year",
    meta_status: "Status",
    switch_language: "Przełącz na polski",
    meta_title: "Kamil Kapsiak – Full-stack Software Engineer | Portfolio",
    meta_description:
      "Portfolio of a full-stack engineer working in TypeScript, Node.js and React: the Trivimo health dashboard, SubTracker, Snack chat, extensions and games.",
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
    image_prev: "Poprzedni obraz",
    image_next: "Następny obraz",
    image_close: "Zamknij",
    social_links: "Linki społecznościowe",
    linkedin_profile: "Profil na LinkedInie",
    github_profile: "Profil na GitHubie",
    email_me: "Napisz do mnie",
    not_found_title: "Nie znaleziono strony",
    not_found_text: "Ta strona nie istnieje albo została przeniesiona.",
    not_found_back: "← Wróć do projektów",
    meta_role: "Rola",
    meta_year: "Rok",
    meta_status: "Status",
    switch_language: "Switch to English",
    meta_title: "Kamil Kapsiak – Full-stack Software Engineer | Portfolio",
    meta_description:
      "Portfolio full-stack developera (TypeScript, Node.js, React): panel zdrowia Trivimo, menedżer subskrypcji SubTracker, czat Snack, rozszerzenia i gry.",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["en"];
export const useT =
  (lang: Lang) =>
  (key: UiKey): string =>
    ui[lang][key];
