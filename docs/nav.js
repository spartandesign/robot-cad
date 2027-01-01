/* ============================================================
   nav.js — one source of truth for the whole book's navigation.
   Add a chapter here and every page's sidebar + pager updates.
   Each page sets <body data-chapter="N"> (or data-chapter="index").
   Pages with file:"" are placeholders (not yet written).
   ============================================================ */

const BOOK = [
  { unit: "Team builds", chapters: [
    { n: "KES", title: "Kestral · engineering review", file: "kestral/index.html" },
    { n: "MTS", title: "Mantis · six-bar practice lab", file: "mantis/index.html" },
    { n: "KF", title: "Kingfisher · lift review", file: "kingfisher/index.html" },
    { n: "TAL", title: "Talon · cascade and sensor lab", file: "talon/index.html" },
    { n: "HRF", title: "Harrier · floating fork lab", file: "harrier/index.html" },
    { n: "13D", title: "F13D · single-Pin clamp", file: "f13d.html" },
    { n: "V31B", title: "V31 · 29-hole two-speed build", file: "v31-29.html" },
    { n: "PG", title: "Peregrine · prototype lab", file: "peregrine.html" },
    { n: "LAB", title: "Osprey student workstations", file: "stations.html" },
    { n: "ODO", title: "R4.06H · build the odom pods", file: "odom.html" },
    { n: "B2", title: "R4.18J-B2 · pneumatic four-bar", file: "four-bar.html" },
    { n: "LFT", title: "R4.13 · upper shaft and tensioners", file: "upper-shaft.html" },
    { n: "CAD", title: "Osprey · Onshape directory", file: "osprey-cad.html" },
    { n: "OS", title: "Osprey · build the ratchet claw", file: "osprey.html" },
    { n: "400", title: "R4.00 lift, claw & Toggles", file: "r400.html" },
    { n: "85D", title: "R3.85D drivetrain · current", file: "r385d.html" },

  ]},
  { unit: "Getting Started", chapters: [
    { n: "GS", title: "Start Here", file: "start-here.html" },
    { n: "CAL", title: "Semester calendar", file: "calendar.html" },
    { n: "DEV", title: "Laptop or iPad?", file: "devices.html" },
  ]},
  { unit: "Modules", chapters: [
    { n: 1, title: "V5 in Onshape", file: "module-1.html" },
    { n: 2, title: "Gears & drivetrains", file: "module-2.html" },
    { n: 3, title: "Custom printed parts", file: "module-3.html" },
    { n: 4, title: "Mechanisms", file: "module-4.html" },
    { n: 5, title: "Cut plates (laser + X-Carve)", file: "module-5.html" },
    { n: 6, title: "TinkerCAD for the laser", file: "module-6.html" },
    { n: 7, title: "Subsystem project", file: "module-7.html" },
  ]},
  { unit: "Build archive", chapters: [
    { n: "93", title: "R3.93 lift & claw · archive", file: "r393.html" },
    { n: "84", title: "R3.84 drivetrain · archive", file: "r384.html" },
    { n: "31", title: "V31 drivetrain · archive", file: "v31.html" },
  ]},
  { unit: "Reference", chapters: [
    { n: "V5", title: "V5 Quick Facts", file: "v5-facts.html" },
    { n: "GL", title: "Onshape glossary", file: "glossary.html" },
  ]},
];

(function () {
  const current = document.body.getAttribute("data-chapter");
  const flat = BOOK.flatMap(u => u.chapters);

  // ----- Sidebar -----
  const toc = document.getElementById("toc");
  if (toc) {
    let html = `<p class="toc__head">Contents</p>`;
    html += `<div class="toc__unit"><a href="index.html"${current === "index" ? ' aria-current="page"' : ""}><span class="num">▣</span><span>Cover &amp; overview</span></a></div>`;
    for (const u of BOOK) {
      html += `<div class="toc__unit"><span class="unit-label">${u.unit}</span>`;
      for (const c of u.chapters) {
        const isCur = String(c.n) === current;
        const numTxt = typeof c.n === "number" ? String(c.n).padStart(2, "0") : c.n;
        if (c.file) {
          html += `<a href="${c.file}"${isCur ? ' aria-current="page"' : ""}><span class="num">${numTxt}</span><span>${c.title}</span></a>`;
        } else {
          html += `<span class="dim"><span class="num">${numTxt}</span><span>${c.title}</span></span>`;
        }
      }
      html += `</div>`;
    }
    toc.innerHTML = html;
  }

  // ----- Prev / next pager -----
  const pager = document.getElementById("pager");
  if (pager && current !== "index") {
    const idx = flat.findIndex(c => String(c.n) === current);
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
    let html = "";
    if (prev && prev.file) {
      html += `<a class="prev" href="${prev.file}"><span class="dir">← Previous</span><span class="name">${prev.n}. ${prev.title}</span></a>`;
    } else { html += `<span class="ph"></span>`; }
    if (next && next.file) {
      html += `<a class="next" href="${next.file}"><span class="dir">Next →</span><span class="name">${next.n}. ${next.title}</span></a>`;
    } else if (next) {
      html += `<span class="ph"></span>`;
    }
    pager.innerHTML = html;
  }

  // ----- Mobile menu toggle -----
  const btn = document.getElementById("menuBtn");
  if (btn && toc) {
    btn.setAttribute("aria-controls", toc.id);
    btn.setAttribute("aria-expanded", "false");
    const setOpen = open => {
      toc.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => setOpen(!toc.classList.contains("open")));
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !toc.classList.contains("open") ||
          (event.target !== btn && !toc.contains(event.target))) return;
      setOpen(false);
      btn.focus();
    });
  }
})();
