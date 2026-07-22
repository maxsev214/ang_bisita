/**
 * Accolades: filmstrip drag + nominee still preview
 */
import { assetUrl } from "./assetUrl.js";

export function initAccolades() {
  initFilmstrip();
  initNomineeWall();
}

function initFilmstrip() {
  const strip = document.querySelector("[data-filmstrip]");
  if (!strip) return;

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  const onDown = (clientX) => {
    isDown = true;
    strip.classList.add("is-dragging");
    startX = clientX;
    scrollLeft = strip.scrollLeft;
  };

  const onUp = () => {
    isDown = false;
    strip.classList.remove("is-dragging");
  };

  const onMove = (clientX) => {
    if (!isDown) return;
    strip.scrollLeft = scrollLeft - (clientX - startX);
  };

  strip.addEventListener("mousedown", (e) => {
    e.preventDefault();
    onDown(e.pageX);
  });
  window.addEventListener("mouseup", onUp);
  window.addEventListener("mouseleave", onUp);
  window.addEventListener("mousemove", (e) => onMove(e.pageX));

  document.querySelectorAll("[data-filmstrip-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-filmstrip-btn") === "next" ? 1 : -1;
      strip.scrollBy({ left: dir * strip.clientWidth * 0.7, behavior: "smooth" });
    });
  });
}

function initNomineeWall() {
  const wall = document.querySelector("[data-nominee-wall]");
  const stage = document.querySelector("[data-nominee-stage]");
  const img = document.querySelector("[data-nominee-img]");
  if (!wall || !stage || !img) return;

  const items = wall.querySelectorAll("[data-nominee]");

  const show = (item) => {
    const src = item.getAttribute("data-src");
    const label = item.getAttribute("data-label") || "";
    const credit = item.getAttribute("data-credit") || "";
    if (!src) return;

    items.forEach((el) => el.classList.toggle("is-active", el === item));
    stage.classList.add("is-lit");
    img.src = assetUrl(src);
    img.alt = credit ? `${label} — ${credit}` : label;
  };

  items.forEach((item, index) => {
    item.addEventListener("mouseenter", () => show(item));
    item.addEventListener("focus", () => show(item));
    item.addEventListener("click", () => show(item));
    if (index === 0) show(item);
  });
}
