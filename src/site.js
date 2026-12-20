const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (navToggle && nav) {
  const closeNav = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });
}

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const empty = document.querySelector(".empty-filter");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
    const heading = document.querySelector("#projects h2");
    if (heading) {
      heading.textContent = filter === "all" ? "Nine projects" : `${shown} project${shown === 1 ? "" : "s"}`;
    }
  });
});

const galleryRoot = document.querySelector("[data-gallery]");
const lightbox = document.querySelector(".lightbox");

if (galleryRoot && lightbox) {
  const figures = [...galleryRoot.querySelectorAll(".shot")];
  const items = figures.map((figure) => {
    const img = figure.querySelector("img");
    const caption = figure.querySelector("figcaption");
    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt") || "",
      caption: caption ? caption.textContent : "",
    };
  });

  const imageEl = lightbox.querySelector(".lightbox-image");
  const captionEl = lightbox.querySelector(".lightbox-caption");
  let index = 0;
  let lastFocus = null;

  function show(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    const item = items[index];
    imageEl.src = item.src;
    imageEl.alt = item.alt;
    captionEl.textContent = item.caption;
  }

  function open(nextIndex) {
    lastFocus = document.activeElement;
    show(nextIndex);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    imageEl.removeAttribute("src");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.addEventListener("click", () => {
      open(Number(button.dataset.galleryIndex));
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".prev").addEventListener("click", () => show(index - 1));
  lightbox.querySelector(".next").addEventListener("click", () => show(index + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  });
}
