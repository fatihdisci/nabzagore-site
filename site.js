const stage = document.querySelector(".hero-stage");
const flip = stage.querySelector(".flip");
const front = stage.querySelector(".cover-front");
const back = stage.querySelector(".cover-back");

flip.hidden = false;
let turning = false;
flip.addEventListener("click", async () => {
  if (turning) return;
  turning = true;
  const flipped = flip.getAttribute("aria-pressed") !== "true";
  const sleeve = stage.querySelector(".sleeve");
  const animate =
    typeof sleeve.animate === "function" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = flipped ? -8 : -4;
  const end = flipped ? -4 : -8;
  const edge = "rotate(-5deg) scaleX(0.08)";
  try {
    if (animate) {
      await sleeve.animate(
        [{ transform: `rotate(${start}deg)` }, { transform: edge }],
        { duration: 150, easing: "ease-in" },
      ).finished;
    }
    front.hidden = flipped;
    back.hidden = !flipped;
    flip.setAttribute("aria-pressed", String(flipped));
    stage.classList.toggle("is-flipped", flipped);
    if (animate) {
      await sleeve.animate(
        [{ transform: edge }, { transform: `rotate(${end}deg)` }],
        { duration: 210, easing: "ease-out" },
      ).finished;
    }
  } finally {
    turning = false;
  }
});

const mobileMenu = document.querySelector(".mobile-nav");
mobileMenu.querySelector("nav").addEventListener("click", () => {
  mobileMenu.open = false;
});
document.addEventListener("pointerdown", (event) => {
  if (!mobileMenu.contains(event.target)) mobileMenu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary").focus();
  }
});

const preview = document.querySelector(".screen-print");
const screen = document.querySelector("#screen");
const caption = document.querySelector("#screen-caption");
const chapters = [...document.querySelectorAll(".chapter")];
const tablist = document.querySelector(".chapter-tabs");

function selectChapter(selected) {
  for (const [index, chapter] of chapters.entries()) {
    const active = index === selected;
    const tab = tablist.children[index];
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    chapter.hidden = !active;
  }
  const chapter = chapters[selected];
  preview.dataset.screen = chapter.dataset.art;
  screen.src = chapter.querySelector(".inline-screen").getAttribute("src");
  screen.alt = chapter.dataset.alt;
  preview.querySelector(".detail-print img").src = screen.src;
  caption.textContent = chapter.dataset.caption;
}

for (const [index, chapter] of chapters.entries()) {
  const tab = document.createElement("button");
  tab.id = "tab-" + chapter.dataset.art;
  tab.type = "button";
  tab.textContent = chapter.dataset.label;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", chapter.id);
  chapter.setAttribute("role", "tabpanel");
  chapter.setAttribute("aria-labelledby", tab.id);
  chapter.tabIndex = 0;
  tab.addEventListener("click", () => selectChapter(index));
  tab.addEventListener("keydown", (event) => {
    const count = chapters.length;
    const next = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectChapter(next);
    tablist.children[next].focus();
  });
  tablist.append(tab);
}

document.documentElement.classList.add("enhanced");
tablist.hidden = false;
preview.hidden = false;
selectChapter(0);

const enlarge = preview.querySelector(".enlarge");
const inspector = document.querySelector(".screen-dialog");
if (typeof inspector.showModal === "function") {
  enlarge.hidden = false;
  enlarge.addEventListener("click", () => {
    const image = screen.cloneNode();
    image.removeAttribute("id");
    image.loading = "eager";
    inspector.querySelector(".inspect-paper").replaceChildren(image);
    inspector.querySelector("#inspect-title").textContent = caption.textContent;
    enlarge.focus({ preventScroll: true });
    inspector.showModal();
  });
  inspector
    .querySelector(".inspect-close")
    .addEventListener("click", () => inspector.close());
  inspector.addEventListener("click", (event) => {
    if (event.target === inspector) inspector.close();
  });
  inspector.addEventListener("close", () => {
    if (!inspector.open)
      inspector.querySelector(".inspect-paper").replaceChildren();
  });
}
const release = document.getElementById("cikis");
function openRelease() {
  if (location.hash === "#cikis") release.open = true;
}
for (const link of document.querySelectorAll('a[href="#cikis"]')) {
  link.addEventListener("click", () => {
    release.open = true;
  });
}
for (const link of document.querySelectorAll(".language-switch a")) {
  // Preserve a shared section when following a language link or opening it
  // in a new tab. The destination stores an explicit preference on arrival.
  function keepSection() {
    link.hash = location.hash;
  }
  keepSection();
  window.addEventListener("hashchange", keepSection);
}
window.addEventListener("hashchange", openRelease);
openRelease();
