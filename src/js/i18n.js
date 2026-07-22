/**
 * EN / FIL language toggle. Strings live here; markup uses data-i18n="key".
 * Use data-i18n-html for keys that contain inline markup.
 */
const STORAGE_KEY = "ang-bisita-lang";

const strings = {
  en: {
    "nav.home": "Home",
    "nav.story": "Story",
    "nav.accolades": "Accolades",
    "nav.trailer": "Trailer",
    "nav.cast": "Cast",
    "nav.bts": "BTS",
    "nav.house": "House of Lourd",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "lang.switch": "Filipino",
    "lang.aria": "Switch language",

    "hero.presents": "House of Lourd presents",
    "hero.credit": "A short film by Lourd Stan Sevilla",
    "hero.cta.trailer": "Watch Trailer",
    "hero.cta.story": "Enter the story",

    "story.eyebrow": "About the film",
    "story.title": "Story",
    "story.synopsis": "Synopsis",
    "story.p1":
      "Within a quiet household, a mother moves through her day with ritual precision. Her routine is broken by a series of unannounced visitors, each leaving a mark on her space, her thoughts, her composure.",
    "story.p2":
      "The day begins in ordinary light, but each arrival grows heavier — pressing on her until she reaches a breaking point, blurring the line between reality and the unseen forces she struggles with.",
    "story.director": "Director's Statement",
    "story.director.p":
      "This film is my attempt to understand my mother: her habits, her eccentricities, and the struggles I grew up witnessing but never fully grasped. The “Bisitas” are my way of giving form to the unseen forces behind her rituals and repetitions, personifications of the small but relentless intrusions that shaped our everyday life. At its heart, the story is about my perspective as a son, searching for meaning in her unexplainable actions and learning to hold compassion for her world, even when it feels impossible to fully understand.",

    "facts.year": "Year",
    "facts.runtime": "Runtime",
    "facts.runtime.value": "Short film",
    "facts.language": "Language",
    "facts.language.value": "Filipino",
    "facts.genre": "Genre",
    "facts.genre.value": "Psychological drama",

    "accolades.eyebrow": "Recognition",
    "accolades.title": "Accolades",
    "accolades.wins": "Wins",
    "accolades.noms": "Nominations",
    "accolades.fests": "Festivals",

    "trailer.eyebrow": "Preview",
    "trailer.title": "Trailer",
    "trailer.play": "Play trailer",

    "cast.eyebrow": "End titles",
    "cast.title": "Cast & Crew",
    "cast.pause": "Pause credits",
    "cast.play": "Play credits",

    "bts.eyebrow": "Production",
    "bts.title": "Behind the Scenes",
    "bts.lede": "Stills from the making of Ang Bisita.",
    "bts.prev": "← Prev",
    "bts.next": "Next →",
    "bts.close": "Close",

    "house.eyebrow": "Presented by",
    "house.title": "House of Lourd",
    "house.body":
      "House of Lourd presents Ang Bisita — a short film by Lourd Stan Sevilla.",
    "house.cta": "Follow on Facebook",

    "contact.eyebrow": "Inquiries",
    "contact.title": "Interested? Let's talk",
    "contact.lede":
      "Festival programmers, collaborators, and press — message us on Facebook about Ang Bisita.",
    "contact.location": "Manila, Philippines",
    "contact.messenger": "Message on Messenger",
    "contact.facebook": "Visit Facebook page",

    "footer.home": "Home",
    "footer.story": "Story",
    "footer.trailer": "Trailer",
    "footer.cast": "Cast",
    "footer.contact": "Contact",
    "footer.copy": "Copyright © Ang Bisita · House of Lourd",
    "footer.facebook": "Facebook",
    "footer.loc": "· Manila, Philippines",
  },

  fil: {
    "nav.home": "Simula",
    "nav.story": "Kuwento",
    "nav.accolades": "Parangal",
    "nav.trailer": "Trailer",
    "nav.cast": "Tauhan",
    "nav.bts": "BTS",
    "nav.house": "House of Lourd",
    "nav.contact": "Makipag-ugnayan",
    "nav.menu": "Menu",
    "lang.switch": "English",
    "lang.aria": "Palitan ang wika",

    "hero.presents": "House of Lourd ang naghahandog",
    "hero.credit": "Maiksing pelikula ni Lourd Stan Sevilla",
    "hero.cta.trailer": "Panoorin ang Trailer",
    "hero.cta.story": "Pasukin ang kuwento",

    "story.eyebrow": "Tungkol sa pelikula",
    "story.title": "Kuwento",
    "story.synopsis": "Sinopsis",
    "story.p1":
      "Sa tahimik na tahanan, gumagalaw ang isang ina sa araw-araw na may ritwal na precision. Nababali ang kanyang gawi ng sunod-sunod na bisitang di inaasahan — bawat isa’y may bakas sa kanyang espasyo, isip, at katahimikan.",
    "story.p2":
      "Nagsisimula ang araw sa karaniwang liwanag, ngunit bawat dating ay tumitindi — hanggang sa abutin niya ang hangganan, kung saan naglalabo ang realidad at ang di nakikitang pwersang kanyang hinaharap.",
    "story.director": "Pahayag ng Direktor",
    "story.director.p":
      "Ang pelikulang ito ay aking pagtatangkang unawain ang aking ina: ang kanyang mga gawi, kakaibang asal, at mga hirap na nasaksihan ko noong bata pa ako ngunit hindi lubos na naintindihan. Ang mga “Bisita” ang aking paraan upang bigyan ng anyo ang di nakikitang pwersa sa likod ng kanyang mga ritwal — personipikasyon ng maliliit ngunit walang humpay na panghihimasok sa araw-araw namin. Sa kaibuturan nito, ito ang pananaw ng isang anak na naghahanap ng kahulugan sa mga di maipaliwanag na kilos, at natututong maging mahabagin sa kanyang mundo.",

    "facts.year": "Taon",
    "facts.runtime": "Haba",
    "facts.runtime.value": "Maiksing pelikula",
    "facts.language": "Wika",
    "facts.language.value": "Filipino",
    "facts.genre": "Uri",
    "facts.genre.value": "Psychological drama",

    "accolades.eyebrow": "Pagkilala",
    "accolades.title": "Parangal",
    "accolades.wins": "Panalo",
    "accolades.noms": "Nominasyon",
    "accolades.fests": "Pista",

    "trailer.eyebrow": "Sulyap",
    "trailer.title": "Trailer",
    "trailer.play": "I-play ang trailer",

    "cast.eyebrow": "Kredito",
    "cast.title": "Tauhan at Crew",
    "cast.pause": "I-pause ang kredito",
    "cast.play": "Ipatakbo ang kredito",

    "bts.eyebrow": "Produksyon",
    "bts.title": "Sa Likod ng Kamera",
    "bts.lede": "Mga larawan mula sa paggawa ng Ang Bisita.",
    "bts.prev": "← Nakaraan",
    "bts.next": "Susunod →",
    "bts.close": "Isara",

    "house.eyebrow": "Inihahandog ng",
    "house.title": "House of Lourd",
    "house.body":
      "Inihahandog ng House of Lourd ang Ang Bisita — maiksing pelikula ni Lourd Stan Sevilla.",
    "house.cta": "Sundan sa Facebook",

    "contact.eyebrow": "Pakikipag-ugnayan",
    "contact.title": "Interesado? Mag-usap tayo",
    "contact.lede":
      "Mga programmer ng pista, katuwang, at press — i-message kami sa Facebook tungkol sa Ang Bisita.",
    "contact.location": "Maynila, Pilipinas",
    "contact.messenger": "Mag-message sa Messenger",
    "contact.facebook": "Bisitahin ang Facebook page",

    "footer.home": "Simula",
    "footer.story": "Kuwento",
    "footer.trailer": "Trailer",
    "footer.cast": "Tauhan",
    "footer.contact": "Makipag-ugnayan",
    "footer.copy": "Copyright © Ang Bisita · House of Lourd",
    "footer.facebook": "Facebook",
    "footer.loc": "· Maynila, Pilipinas",
  },
};

function applyLang(lang) {
  const dict = strings[lang] || strings.en;
  document.documentElement.lang = lang === "fil" ? "fil" : "en";
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || !(key in dict)) return;
    if (el.hasAttribute("data-i18n-html")) {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && key in dict) el.setAttribute("aria-label", dict[key]);
  });

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.textContent = dict["lang.switch"];
    toggle.setAttribute("aria-label", dict["lang.aria"]);
    toggle.setAttribute("lang", lang === "fil" ? "en" : "fil");
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }

  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initI18n() {
  let lang = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fil") lang = saved;
  } catch {
    /* ignore */
  }

  applyLang(lang);

  document.querySelector("[data-lang-toggle]")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.lang === "fil" ? "en" : "fil";
    applyLang(next);
  });
}

export function t(key) {
  const lang = document.documentElement.dataset.lang || "en";
  return strings[lang]?.[key] ?? strings.en[key] ?? key;
}
