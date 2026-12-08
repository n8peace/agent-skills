// Tell scan: deterministic checks for "vibecoded" signals on a rendered page.
// Run in the page (browser pane javascript_tool, or devtools). Returns a report object.
// Modeled on Adrian Krebs' Show HN slop scoring and the Hallmark anti-pattern list.
(() => {
  const els = [...document.querySelectorAll("body *")].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  const cs = (e) => getComputedStyle(e);
  const hasText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const textEls = els.filter(hasText);
  const tells = [];
  const add = (id, msg, n) => tells.push({ id, msg, count: n });

  // Type
  const families = new Set(textEls.map((e) => cs(e).fontFamily.split(",")[0].replace(/["']/g, "").trim()));
  if (families.size > 2) add("fonts", `${families.size} font families: ${[...families].join(", ")} (max 2)`);
  const sizes = new Set(textEls.map((e) => cs(e).fontSize));
  if (sizes.size > 9) add("type-scale", `${sizes.size} distinct font sizes (max 9 on the house scale)`);
  const offScale = [...sizes].map(parseFloat).filter((s) => ![12, 14, 16, 20, 24, 32, 48, 64, 96].includes(Math.round(s)));
  if (offScale.length) add("off-scale", `font sizes off the house scale: ${offScale.map(Math.round).join(", ")}`);
  const heavy = textEls.filter((e) => +cs(e).fontWeight >= 800);
  if (heavy.length > 2) add("heavy-weight", `${heavy.length} text elements at weight 800+`, heavy.length);

  // Gradient text, centered paragraphs, emoji in headings
  const gradText = els.filter((e) => cs(e).backgroundClip === "text" || cs(e).webkitBackgroundClip === "text");
  if (gradText.length) add("gradient-text", "gradient text on headings", gradText.length);
  const centeredP = [...document.querySelectorAll("p")].filter((p) => cs(p).textAlign === "center" && p.textContent.trim().length > 140);
  if (centeredP.length) add("centered-paragraphs", "centered paragraphs over 140 characters", centeredP.length);
  const emojiRe = /\p{Extended_Pictographic}/u;
  const emojiHeads = [...document.querySelectorAll("h1,h2,h3,h4,nav a,button")].filter((h) => emojiRe.test(h.textContent));
  if (emojiHeads.length) add("emoji-chrome", "emoji in headings, nav, or buttons", emojiHeads.length);

  // Eyebrows: small uppercase line directly above a heading
  const eyebrows = [...document.querySelectorAll("h1,h2,h3")].filter((h) => {
    const p = h.previousElementSibling;
    if (!p) return false;
    const s = cs(p);
    return parseFloat(s.fontSize) <= 14 && (s.textTransform === "uppercase" || /^[A-Z0-9 ·/&-]{3,}$/.test(p.textContent.trim()));
  });
  if (eyebrows.length > 1) add("eyebrows", "eyebrow labels above headings", eyebrows.length);

  // Color: purple defaults, accent sprawl
  const purple = els.filter((e) => /99,\s*102,\s*241|79,\s*70,\s*229|139,\s*92,\s*246|124,\s*58,\s*237|168,\s*85,\s*247/.test(cs(e).backgroundColor + cs(e).color + cs(e).backgroundImage));
  if (purple.length) add("tailwind-purple", "Tailwind indigo/violet defaults in use", purple.length);
  const sat = new Set();
  els.forEach((e) => {
    for (const c of [cs(e).color, cs(e).backgroundColor]) {
      const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
      if (!m || (m[4] !== undefined && +m[4] < 0.2)) continue;
      const [r, g, b] = [+m[1], +m[2], +m[3]];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (max - min > 60) sat.add(`${Math.round(r / 32)},${Math.round(g / 32)},${Math.round(b / 32)}`);
    }
  });
  if (sat.size > 3) add("accent-sprawl", `${sat.size} distinct saturated colors (want 1 accent plus status colors)`);

  // Surfaces
  const radii = new Set(els.map((e) => cs(e).borderTopLeftRadius).filter((r) => r !== "0px"));
  if (radii.size > 4) add("radius-sprawl", `${radii.size} distinct radii: ${[...radii].slice(0, 8).join(", ")}`);
  const glass = els.filter((e) => cs(e).backdropFilter && cs(e).backdropFilter !== "none");
  if (glass.length > 2) add("glass-soup", "backdrop-filter on more than 2 elements", glass.length);
  const stripes = els.filter((e) => {
    const s = cs(e);
    return parseFloat(s.borderLeftWidth) >= 3 && parseFloat(s.borderRightWidth) === 0 && e.getBoundingClientRect().height > 40;
  });
  if (stripes.length) add("border-stripe", "colored left-border stripes on cards", stripes.length);
  const z = els.filter((e) => +cs(e).zIndex >= 999);
  if (z.length) add("z-9999", "z-index 999+ (use a z-index scale)", z.length);

  // Motion and focus
  const tAll = els.filter((e) => /(^|,\s*)all\b/.test(cs(e).transitionProperty) && parseFloat(cs(e).transitionDuration) > 0);
  if (tAll.length) add("transition-all", "transition: all", tAll.length);
  let selection = false, focusVisible = false, reducedMotion = false;
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { continue; }
    const walk = (list) => {
      for (const r of list) {
        if (r.selectorText?.includes("::selection")) selection = true;
        if (r.selectorText?.includes(":focus-visible")) focusVisible = true;
        if (r.conditionText?.includes("prefers-reduced-motion")) reducedMotion = true;
        if (r.cssRules) walk(r.cssRules);
      }
    };
    walk(rules);
  }
  if (!selection) add("no-selection", "no ::selection color (browser default)");
  if (!focusVisible) add("no-focus-visible", "no :focus-visible styles");
  if (!reducedMotion) add("no-reduced-motion", "no prefers-reduced-motion handling");

  // Numbers without tabular figures
  const nums = textEls.filter((e) => /\d[\d,.:%$]{2,}/.test(e.textContent) && e.textContent.trim().length < 24 && !cs(e).fontVariantNumeric.includes("tabular"));
  if (nums.length > 2) add("proportional-numbers", "short numeric values without tabular-nums", nums.length);

  // Head and browser surfaces
  const icon = document.querySelector("link[rel~='icon']");
  if (!icon || /favicon\.ico$/.test(icon.href) && !document.querySelector("link[rel='apple-touch-icon']")) add("favicon", "no designed favicon set (missing icon or apple-touch-icon)");
  const og = document.querySelector("meta[property='og:image']");
  if (!og) add("og-image", "no og:image");
  if (!document.querySelector("meta[name='theme-color']")) add("theme-color", "no theme-color meta");
  // A hidden browser pane reports innerWidth 0; only judge overflow on a real viewport.
  const vw = document.documentElement.clientWidth;
  if (vw > 0 && document.documentElement.scrollWidth > vw + 1) add("h-scroll", "page scrolls horizontally");

  const score = Math.max(0, 10 - tells.length);
  return { url: location.href, viewport: `${innerWidth}x${innerHeight}`, tellCount: tells.length, roughScore: score, tells };
})();
