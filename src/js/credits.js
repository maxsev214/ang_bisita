import { t } from "./i18n.js";

export function initCredits() {
  const scroll = document.querySelector("[data-credits-scroll]");
  const toggle = document.querySelector("[data-credits-toggle]");
  if (!scroll || !toggle) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    toggle.hidden = true;
    return;
  }

  let paused = false;

  const syncLabel = () => {
    toggle.textContent = paused ? t("cast.play") : t("cast.pause");
    toggle.dataset.paused = paused ? "true" : "";
  };

  toggle.addEventListener("click", () => {
    paused = !paused;
    scroll.classList.toggle("is-paused", paused);
    syncLabel();
  });

  document.addEventListener("langchange", syncLabel);
}

export function initTrailer() {
  const frame = document.querySelector("[data-trailer]");
  const video = document.getElementById("trailer-video");
  const playBtn = document.querySelector("[data-trailer-play]");

  if (!frame || !video || !playBtn) return;

  const start = async () => {
    try {
      video.controls = true;
      await video.play();
      playBtn.hidden = true;
    } catch {
      video.controls = true;
    }
  };

  playBtn.addEventListener("click", start);

  video.addEventListener("pause", () => {
    if (video.currentTime > 0 && !video.ended) {
      playBtn.hidden = false;
    }
  });

  video.addEventListener("play", () => {
    playBtn.hidden = true;
  });

  video.addEventListener("ended", () => {
    playBtn.hidden = false;
    video.controls = false;
  });
}
