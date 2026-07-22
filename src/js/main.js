import { initNav } from "./nav.js";
import { initMotion } from "./motion.js";
import { initCredits, initTrailer } from "./credits.js";
import { initBtsGallery } from "./bts.js";
import { initAccolades } from "./accolades.js";

document.addEventListener("DOMContentLoaded", () => {
  initBtsGallery();
  initNav();
  initMotion();
  initCredits();
  initTrailer();
  initAccolades();
});
