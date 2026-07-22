import { initNav } from "./nav.js";
import { initMotion } from "./motion.js";
import { initCredits, initTrailer } from "./credits.js";
import { initBtsGallery } from "./bts.js";
import { initAccolades } from "./accolades.js";
import { initI18n } from "./i18n.js";

document.addEventListener("DOMContentLoaded", () => {
  initI18n();
  initBtsGallery();
  initNav();
  initMotion();
  initCredits();
  initTrailer();
  initAccolades();
});
