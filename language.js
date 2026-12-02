(() => {
  const key = "nabzagore.site.language";
  const url = new URL(location.href);
  const current = document.documentElement.lang;
  const explicit = url.searchParams.get("lang");
  const supported = ["tr", "en"];
  let saved;
  try {
    if (supported.includes(explicit)) localStorage.setItem(key, explicit);
    saved = localStorage.getItem(key);
  } catch {
    // Language links also work when storage is disabled.
  }

  // A shared English URL keeps its language. The neutral home page follows
  // the visitor's saved choice and then the first supported browser language.
  const browser = (navigator.languages || [navigator.language])
    .map((value) => value.toLowerCase().split("-")[0])
    .find((value) => supported.includes(value));
  const preferred = supported.includes(explicit)
    ? explicit
    : current === "en"
      ? current
      : saved || browser || "tr";
  if (supported.includes(preferred) && preferred !== current) {
    const link = document.querySelector(`link[hreflang="${preferred}"]`);
    const next = new URL(link.href);
    next.hash = url.hash;
    location.replace(next);
  }
})();
