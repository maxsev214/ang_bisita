/**
 * BTS camera-roll: viewfinder stage + filmstrip thumbnails + lightbox
 */
const bundled = import.meta.glob("../assets/bts/*.{png,jpg,jpeg,webp,JPG,JPEG,WEBP}", {
  eager: true,
  import: "default",
});

async function listPublicBts() {
  try {
    const res = await fetch("/images/bts/manifest.json", { cache: "no-store" });
    if (!res.ok) return [];
    const files = await res.json();
    if (!Array.isArray(files)) return [];
    return files
      .filter((f) => typeof f === "string" && /\.(jpe?g|png|webp)$/i.test(f))
      .map((f) => `/images/bts/${f.replace(/^.*[\\/]/, "")}`);
  } catch {
    return [];
  }
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function cleanName(name) {
  return name.replace(/\.[^.]+$/, "").replace(/[-_()]/g, " ").trim();
}

export async function initBtsGallery() {
  const deck = document.querySelector("[data-bts-deck]");
  const strip = document.querySelector("[data-bts-strip]");
  const hero = document.querySelector("[data-bts-hero]");
  const counter = document.querySelector("[data-bts-counter]");
  const take = document.querySelector("[data-bts-take]");
  const hint = document.querySelector("[data-bts-hint]");
  const stage = document.querySelector("[data-bts-stage]");
  const prevBtn = document.querySelector("[data-bts-prev]");
  const nextBtn = document.querySelector("[data-bts-next]");
  const lightbox = document.querySelector("[data-bts-lightbox]");
  const lightboxImg = document.querySelector("[data-bts-lightbox-img]");
  const closeBtn = document.querySelector("[data-bts-close]");

  if (!deck || !strip || !hero || !counter) return;

  const seen = new Set();
  const items = [];

  Object.entries(bundled).forEach(([path, url]) => {
    const name = path.split("/").pop() || "still";
    if (seen.has(name.toLowerCase())) return;
    seen.add(name.toLowerCase());
    items.push({ url, name });
  });

  const publicUrls = await listPublicBts();
  publicUrls.forEach((url) => {
    const name = url.split("/").pop() || "still";
    if (seen.has(name.toLowerCase())) return;
    seen.add(name.toLowerCase());
    items.push({ url, name });
  });

  items.sort((a, b) => a.name.localeCompare(b.name));

  if (!items.length) {
    if (hint) {
      hint.innerHTML =
        `No stills yet — drop photos in <code>src/assets/bts/</code> or <code>public/images/bts/</code>.`;
    }
    return;
  }

  deck.hidden = false;
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    hero.src = item.url;
    hero.alt = `Behind the scenes — ${cleanName(item.name)}`;
    counter.textContent = `${pad(index + 1)} / ${pad(items.length)}`;
    if (take) take.textContent = `TAKE ${pad(index + 1)}`;

    strip.querySelectorAll("[data-bts-thumb]").forEach((btn, n) => {
      btn.classList.toggle("is-active", n === index);
      btn.setAttribute("aria-selected", n === index ? "true" : "false");
    });

    const active = strip.querySelector(".is-active");
    if (active) {
      active.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  strip.replaceChildren();
  items.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bts__thumb";
    btn.setAttribute("data-bts-thumb", "");
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-label", `Frame ${pad(i + 1)}`);

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = "";
    img.loading = "lazy";
    img.draggable = false;

    const label = document.createElement("span");
    label.textContent = pad(i + 1);

    btn.append(img, label);
    btn.addEventListener("click", () => show(i));
    strip.appendChild(btn);
  });

  prevBtn?.addEventListener("click", () => show(index - 1));
  nextBtn?.addEventListener("click", () => show(index + 1));

  const openLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = items[index].url;
    lightboxImg.alt = hero.alt;
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    if (typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
  };

  stage?.addEventListener("click", openLightbox);
  stage?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox();
    }
  });
  closeBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const section = document.getElementById("bts");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView && !lightbox?.open) return;

    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "Escape") closeLightbox();
  });

  if (hint) {
    hint.innerHTML = `${items.length} frames on the roll · click the viewfinder to enlarge · <a href="https://www.facebook.com/profile.php?id=61583352252414" rel="noopener noreferrer" target="_blank">Facebook</a>`;
  }

  show(0);
}
