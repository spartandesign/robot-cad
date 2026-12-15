/* ============================================================
   robotcad.js — robotics CAD practice tools (VEX V5, inches).
   Self-contained: works on Model & Make, Robot CAD, and Build & Code.
     <div class="sim pitchsim"></div>      hole pattern counter (0.5 in pitch)
     <div class="sim bracketsim"></div>    bracket designer on the hole grid
     <div class="sim gearsim"></div>       gear ratio + drivetrain speed
     <div class="sim fourbarsim"></div>    four-bar linkage
     <div class="sim holecomp"></div>      laser hole compensation
     <div class="sim reviewsim"></div>     design review checklist
     <div class="sim workplanesim"></div>  TinkerCAD SVG export: what crosses the workplane
   Facts used (VEX Library): 0.5 in hole pitch; #8-32 screws (0.164 in);
   gears 12/36/60/84 T; gear ratio = driven : driving; cartridges 100/200/600 RPM.
   ============================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = { navy: "#1F3864", orange: "#C55A11", blue: "#2E75B6", green: "#3F6B2A", red: "#B42318", ink: "#1A1A1A", gray: "#5B6470", steel: "#C9D1DB", steel2: "#9AA6B4", tan: "#E7B98F", print: "#9DC3E6" };
  const P = 0.5; // VEX pitch, inches
  const f3 = x => (+x).toFixed(3), f2 = x => (+x).toFixed(2);

  // shared styles, injected once
  if (!document.getElementById("robotcad-css")) {
    const st = document.createElement("style"); st.id = "robotcad-css";
    st.textContent = `.rc-row{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin:8px 0;font-size:14.5px}
.holecomp .rc-row label{flex-wrap:wrap;max-width:100%}.holecomp .rc-row select{max-width:100%}
.rc-row label{display:flex;align-items:center;gap:6px}.rc-row select,.rc-row input[type=text]{font:inherit;font-size:14.5px;padding:4px 8px;border:1.5px solid #d6dbe3;border-radius:8px;background:#fff}
.rc-row input[type=range]{flex:1;min-width:140px;accent-color:${C.orange}}.rc-out{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:8px 0}
.rc-out div{background:#fff;border:1px solid #d6dbe3;border-radius:10px;padding:8px 10px}.rc-out b{display:block;font-size:12px;color:${C.gray};font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.rc-out span{font-family:ui-monospace,Consolas,monospace;font-size:19px;font-weight:800;color:${C.navy}}.rc-list{font-family:ui-monospace,Consolas,monospace;font-size:13.5px;background:#fff;border:1px solid #d6dbe3;border-radius:8px;padding:8px 10px;white-space:pre-wrap;margin:6px 0}
.rc-svg{width:100%;height:auto;touch-action:manipulation}.rc-row [hidden],[hidden].rc-row,label[hidden]{display:none!important}.rc-check label{display:flex;gap:8px;align-items:flex-start;padding:6px 8px;border:1px solid #d6dbe3;border-radius:8px;background:#fff;margin:5px 0;cursor:pointer;font-size:14.5px}`;
    document.head.appendChild(st);
  }

  // ---------- 1. Hole pattern counter ----------
  $$(".pitchsim").forEach(el => {
    el.innerHTML = `<svg class="rc-svg" viewBox="0 0 640 120" role="img" aria-label="A strip of VEX metal with square holes every 0.5 inch"></svg>
      <div class="rc-row"><label>Length in holes <input type="range" class="pt-n" min="2" max="35" value="15"></label><span class="sim__phase pt-v"></span></div>
      <div class="rc-row"><label>First hole <select></select></label><label>Second hole <select></select></label></div>
      <div class="rc-out"><div><b>Nominal overall length</b><span class="pt-len"></span></div><div><b>First to last hole centers</b><span class="pt-cc"></span></div><div role="status"><b>Selected center span</b><span class="pt-sel">—</span></div></div>`;
    const svg = $("svg", el), length = $(".pt-n", el), selectors = $$("select", el);
    let pick = [null, null];
    const resetOptions = () => {
      const options = Array.from({ length: Number(length.value) }, (_, i) =>
        `<option value="${i}">Hole ${i + 1}</option>`).join("");
      selectors.forEach(select => select.innerHTML = '<option value="">Choose a hole</option>' + options);
      pick = [null, null];
      draw();
    };
    function draw() {
      const k = +length.value, w = Math.min(600 / k, 34), x0 = (640 - w * k) / 2; let s = `<rect x="${x0}" y="35" width="${w * k}" height="${w * 1.1}" rx="3" fill="${C.steel}" stroke="${C.steel2}" stroke-width="2"/>`;
      for (let i = 0; i < k; i++) { const on = pick.includes(i), cx = x0 + w * (i + .5);
        s += `<rect data-i="${i}" x="${cx - w * .2}" y="${35 + w * .35}" width="${w * .4}" height="${w * .4}" fill="${on ? C.orange : "#fff"}" stroke="${C.ink}" stroke-width="1" style="cursor:pointer"/>`; }
      const hasPair = pick.every(i => i !== null);
      if (hasPair) { const [a, b] = pick, xa = x0 + w * (a + .5), xb = x0 + w * (b + .5);
        s += `<line x1="${xa}" y1="25" x2="${xb}" y2="25" stroke="${C.orange}" stroke-width="2.5"/><line x1="${xa}" y1="18" x2="${xa}" y2="32" stroke="${C.orange}" stroke-width="2"/><line x1="${xb}" y1="18" x2="${xb}" y2="32" stroke="${C.orange}" stroke-width="2"/>`; }
      svg.innerHTML = s;
      $(".pt-v", el).textContent = `${k} holes`; $(".pt-len", el).textContent = `${f2(k * P)} in`; $(".pt-cc", el).textContent = `${f2((k - 1) * P)} in`;
      $(".pt-sel", el).textContent = hasPair ? `${f2(Math.abs(pick[1] - pick[0]) * P)} in` : "—";
      selectors.forEach((select, slot) => {
        select.value = pick[slot] ?? "";
        const other = pick[1 - slot];
        for (const option of select.options) option.disabled = option.value === String(other);
      });
      $$("rect[data-i]", svg).forEach(hole => hole.addEventListener("click", () => {
        const i = Number(hole.dataset.i);
        if (hasPair) pick = [i, null];
        else if (pick.includes(i)) pick[pick.indexOf(i)] = null;
        else pick[pick.indexOf(null)] = i;
        draw();
      }));
    }
    selectors.forEach((select, slot) => select.addEventListener("change", () => {
      pick[slot] = select.value === "" ? null : Number(select.value);
      draw();
    }));
    length.addEventListener("input", resetOptions);
    resetOptions();
  });

  // ---------- 2. Bracket designer ----------
  $$(".bracketsim").forEach(el => {
    const COLS = 9, ROWS = 5, S = 52;
    const width = COLS * S + 40, height = ROWS * S + 40;
    const cellsMarkup = Array.from({ length: COLS * ROWS }, (_, i) =>
      `<button type="button" tabindex="${i === 0 ? 0 : -1}" aria-label="Column ${i % COLS + 1}, row ${Math.floor(i / COLS) + 1}" aria-pressed="false"></button>`).join("");
    el.innerHTML = `<div class="bk-layout">
      <svg class="rc-svg" viewBox="0 0 ${width} ${height}" aria-hidden="true"></svg>
      <div class="bk-grid" role="group" aria-label="Hole positions spaced 0.5 in apart" style="inset:${2000 / height}% ${2000 / width}%;grid-template:repeat(${ROWS},1fr)/repeat(${COLS},1fr)">${cellsMarkup}</div>
      </div>
      <div class="rc-row"><label>Edge margin <select class="bk-m"><option value="0.25" selected>0.25 in (half the pitch)</option><option value="0.375">0.375 in</option><option value="0.5">0.5 in</option></select></label>
        <label>Screw hole Ø <select class="bk-d"><option value="0.170">0.170 in</option><option value="0.180" selected>0.180 in</option><option value="0.190">0.190 in</option></select></label>
        <button type="button" class="sim__btn bk-clear">Clear</button></div>
      <div class="rc-out"><div><b>Plate size</b><span class="bk-size">—</span></div><div><b>Screw holes</b><span class="bk-n">0</span></div><div><b>Hole Ø</b><span class="bk-dia"></span></div></div>
      <p class="sim__say bk-say" aria-live="polite"></p><div class="rc-list bk-list"></div>`;
    const svg = $("svg", el), cells = $$(".bk-grid button", el);
    const on = new Set(["1,1", "4,1"]);
    let tabStop = cells[0];
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    cells.forEach((cell, i) => {
      const col = i % COLS, row = Math.floor(i / COLS), key = `${col},${row}`;
      cell.addEventListener("focus", () => {
        tabStop.tabIndex = -1;
        cell.tabIndex = 0;
        tabStop = cell;
      });
      cell.addEventListener("click", () => {
        if (on.has(key)) on.delete(key);
        else on.add(key);
        draw();
      });
      cell.addEventListener("keydown", event => {
        const direction = directions[event.key];
        if (!direction) return;
        event.preventDefault();
        const x = col + direction[0], y = row + direction[1];
        if (x >= 0 && x < COLS && y >= 0 && y < ROWS) cells[y * COLS + x].focus();
      });
    });
    function draw() {
      let s = ""; const m = +$(".bk-m", el).value, d = +$(".bk-d", el).value;
      const pts = [...on].map(k => k.split(",").map(Number));
      if (pts.length) {
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
        const mm = m / P * S;
        s += `<rect x="${20 + minx * S + S / 2 - mm}" y="${20 + miny * S + S / 2 - mm}" width="${(maxx - minx) * S + 2 * mm}" height="${(maxy - miny) * S + 2 * mm}" rx="8" fill="${C.print}" stroke="${C.navy}" stroke-width="3" opacity=".9"/>`;
        const W = (maxx - minx) * P + 2 * m, H = (maxy - miny) * P + 2 * m;
        $(".bk-size", el).textContent = `${f2(W)} × ${f2(H)} in`;
        $(".bk-list", el).textContent = "Hole centers, measured from the plate's lower-left corner (in):\n" + pts.sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([x, y]) => `x ${f3((x - minx) * P + m)}   y ${f3((maxy - y) * P + m)}`).join("\n");
        const say = $(".bk-say", el);
        if (pts.length === 1) say.innerHTML = `<strong style="color:${C.red}">One screw is a hinge.</strong> The bracket can spin around it. Add a second hole.`;
        else if (new Set(ys).size === 1 || new Set(xs).size === 1) say.innerHTML = `<strong style="color:${C.green}">Holds.</strong> Two or more holes in a line stop spinning. Add a hole out of line if the bracket will be pushed sideways.`;
        else say.innerHTML = `<strong style="color:${C.green}">Strong.</strong> Holes in two directions lock the bracket in place.`;
      } else { $(".bk-size", el).textContent = "—"; $(".bk-list", el).textContent = ""; $(".bk-say", el).textContent = "Choose grid points to place screw holes."; }
      cells.forEach((cell, i) => {
        const col = i % COLS, row = Math.floor(i / COLS);
        const x = 20 + col * S + S / 2, y = 20 + row * S + S / 2;
        const selected = on.has(`${col},${row}`);
        cell.setAttribute("aria-pressed", String(selected));
        s += selected
          ? `<circle cx="${x}" cy="${y}" r="${d / P * S / 2}" fill="#fff" stroke="${C.navy}" stroke-width="2.5"/>`
          : `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${C.gray}"/>`;
      });
      svg.innerHTML = s; $(".bk-n", el).textContent = on.size; $(".bk-dia", el).textContent = `${f3(d)} in`;
    }
    $$("select", el).forEach(x => x.addEventListener("change", draw)); $(".bk-clear", el).addEventListener("click", () => { on.clear(); draw(); }); draw();
  });

  // ---------- 3. Gear ratio + drivetrain ----------
  $$(".gearsim").forEach(el => {
    const G = [12, 36, 60, 84], opt = (sel) => G.map(g => `<option value="${g}" ${g === sel ? "selected" : ""}>${g} T</option>`).join("");
    el.innerHTML = `<svg class="rc-svg" viewBox="0 0 640 230" role="img" aria-label="A driving gear and a driven gear turning together"></svg>
      <div class="rc-row"><label>Motor cartridge <select class="gr-m"><option value="100">Red · 100 RPM</option><option value="200" selected>Green · 200 RPM</option><option value="600">Blue · 600 RPM</option></select></label>
        <label>Driving (on motor) <select class="gr-a">${opt(36)}</select></label><label>Driven <select class="gr-b">${opt(60)}</select></label></div>
      <div class="rc-row"><label><input type="checkbox" class="gr-c"> Add a second stage</label><label>Driving 2 <select class="gr-a2" disabled>${opt(12)}</select></label><label>Driven 2 <select class="gr-b2" disabled>${opt(36)}</select></label>
        <label>Wheel <select class="gr-w"><option value="2.75">2.75 in</option><option value="3.25" selected>3.25 in</option><option value="4">4 in</option></select></label></div>
      <div class="rc-out"><div><b>Gear ratio</b><span class="gr-r"></span></div><div><b>Output speed</b><span class="gr-rpm"></span></div><div><b>Torque</b><span class="gr-t"></span></div><div><b>Wheel speed</b><span class="gr-v"></span></div></div>
      <p class="sim__say gr-say" aria-live="polite"></p>`;
    const svg = $("svg", el); let ang = 0, last = performance.now(), live = true;
    const io = new IntersectionObserver(e => { live = e[0].isIntersecting; }); io.observe(el);
    function gearPath(cx, cy, T, a) {
      const r = T * 1.7 + 14, ro = r + 6; let d = "";
      for (let i = 0; i < T; i++) { const t0 = a + i * 2 * Math.PI / T, w = Math.PI / T * .5;
        const p = [[r, t0 - w * 1.4], [ro, t0 - w * .6], [ro, t0 + w * .6], [r, t0 + w * 1.4]];
        p.forEach(([rr, tt], j) => d += `${i === 0 && j === 0 ? "M" : "L"}${f2(cx + rr * Math.cos(tt))},${f2(cy + rr * Math.sin(tt))} `); }
      return d + "Z";
    }
    function vals() {
      const m = +$(".gr-m", el).value, a = +$(".gr-a", el).value, b = +$(".gr-b", el).value, two = $(".gr-c", el).checked;
      const a2 = +$(".gr-a2", el).value, b2 = +$(".gr-b2", el).value, w = +$(".gr-w", el).value;
      const ratio = (b / a) * (two ? b2 / a2 : 1), rpm = m / ratio, ips = rpm * Math.PI * w / 60;
      return { m, a, b, two, ratio, rpm, ips };
    }
    function text() {
      const v = vals(); $(".gr-a2", el).disabled = $(".gr-b2", el).disabled = !v.two;
      const R = v.ratio >= 1 ? `${f2(v.ratio)} : 1` : `1 : ${f2(1 / v.ratio)}`;
      $(".gr-r", el).textContent = R; $(".gr-rpm", el).textContent = `${Math.round(v.rpm)} RPM`; $(".gr-t", el).textContent = `${f2(v.ratio)} ×`;
      $(".gr-v", el).textContent = `${f2(v.ips / 12)} ft/s`;
      $(".gr-say", el).innerHTML = v.ratio > 1 ? `<strong>Torque gearing:</strong> the output turns ${f2(v.ratio)}× slower with ${f2(v.ratio)}× the torque. Good for arms and lifts.`
        : v.ratio < 1 ? `<strong>Speed gearing:</strong> the output turns ${f2(1 / v.ratio)}× faster with less torque. Watch out: too fast can be hard to control.`
        : `<strong>1 : 1.</strong> Same speed and torque. The gears only move the motion to a new place.`;
      $(".gr-say", el).innerHTML += ` <span style="color:${C.gray}">(Ideal numbers: real robots lose some to friction.)</span>`;
    }
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now; const v = vals();
      if (live) {
        ang += dt * (v.m / 60) * 2 * Math.PI * .15;
        const ra = v.a * 1.7 + 20, rb = v.b * 1.7 + 20, cy = 0, xa = 0, xb = ra + rb - 3;
        const sc = Math.min(1, 600 / (2 * ra + 2 * rb + 30), 175 / (2 * Math.max(ra, rb) + 40));
        const ox = 320 - (xa - ra + xb + rb) / 2 * sc, oy = 100;
        svg.innerHTML = `<g transform="translate(${ox},${oy}) scale(${sc})">
          <path d="${gearPath(xa, cy, v.a, ang)}" fill="${C.print}" stroke="${C.navy}" stroke-width="2"/><circle cx="${xa}" cy="${cy}" r="8" fill="${C.orange}"/>
          <text x="${xa}" y="${cy + ra + 34}" text-anchor="middle" font-size="18" font-weight="800" fill="${C.navy}">${v.a} T · motor</text>
          <path d="${gearPath(xb, cy, v.b, -ang * v.a / v.b + Math.PI / v.b)}" fill="${C.tan}" stroke="${C.orange}" stroke-width="2"/><circle cx="${xb}" cy="${cy}" r="8" fill="${C.navy}"/>
          <text x="${xb}" y="${cy + rb + 34}" text-anchor="middle" font-size="18" font-weight="800" fill="${C.orange}">${v.b} T · output</text></g>`;
      }
      requestAnimationFrame(frame);
    }
    $$("select,input", el).forEach(x => x.addEventListener("input", text)); text(); requestAnimationFrame(frame);
  });

  // ---------- 4. Four-bar linkage ----------
  $$(".fourbarsim").forEach(el => {
    el.innerHTML = `<svg class="rc-svg" viewBox="0 -48 520 448" role="img" aria-label="Four-bar lift diagram with a fixed tower, two arms, and an outer link between the arm tips"></svg>
      <div class="rc-row"><label>Input arm angle <input type="range" class="fb-t" min="-60" max="80" value="20"></label><span class="fb-tv" aria-hidden="true"></span></div>
      <div class="rc-row"><label>Outer link length <input type="range" class="fb-c" min="40" max="160" value="110"></label><span class="fb-cv" aria-hidden="true"></span></div>
      <div class="rc-row"><label>Output arm length <input type="range" class="fb-r" min="70" max="200" value="150"></label><span class="fb-rv" aria-hidden="true"></span></div>
      <div class="rc-row"><button type="button" class="sim__btn sim__btn--go fb-par">Parallel four-bar</button><button type="button" class="sim__btn fb-play">Play</button><span class="fb-motion-note" hidden>Use the angle slider with reduced motion.</span></div>
      <p class="sim__say fb-say" aria-live="polite"></p>`;

    const svg = $("svg", el);
    const angle = $(".fb-t", el), outerLink = $(".fb-c", el), outputArm = $(".fb-r", el);
    const play = $(".fb-play", el), status = $(".fb-say", el);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const towerLength = 90, inputLength = 130;
    const lowerPivot = [230, 262], upperPivot = [230, 262 - towerLength];
    const settings = [
      [angle, $(".fb-tv", el), "°", " degrees"],
      [outerLink, $(".fb-cv", el), " units", " units"],
      [outputArm, $(".fb-rv", el), " units", " units"]
    ];
    let timer, direction = 1;

    function draw() {
      for (const [input, readout, unit, spokenUnit] of settings) {
        const accessibleValue = input.value + spokenUnit;
        if (input.getAttribute("aria-valuetext") !== accessibleValue) {
          input.setAttribute("aria-valuetext", accessibleValue);
          readout.textContent = input.value + unit;
        }
      }

      const radians = Number(angle.value) * Math.PI / 180;
      const outerLength = Number(outerLink.value), outputLength = Number(outputArm.value);
      const inputTip = [
        lowerPivot[0] + inputLength * Math.cos(radians),
        lowerPivot[1] - inputLength * Math.sin(radians)
      ];
      const dx = upperPivot[0] - inputTip[0], dy = upperPivot[1] - inputTip[1];
      const distance = Math.hypot(dx, dy);
      const link = (from, to, color, width) =>
        `<line x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

      const tower = `<rect x="215" y="${upperPivot[1] - 16}" width="30" height="${towerLength + 40}" fill="${C.steel}" stroke="${C.gray}" stroke-width="2"/>`;
      let drawing = tower + link(lowerPivot, inputTip, C.blue, 10);
      const pivots = [lowerPivot, upperPivot, inputTip];
      let message = "The links cannot connect at this angle. Change the angle or a link length.";

      if (distance <= outerLength + outputLength && distance >= Math.abs(outerLength - outputLength)) {
        // The output tip lies at the intersection of circles around the input tip and upper pivot.
        const offset = (outerLength ** 2 - outputLength ** 2 + distance ** 2) / (2 * distance);
        const height = Math.sqrt(Math.max(0, outerLength ** 2 - offset ** 2));
        const outputTip = [
          inputTip[0] + (offset * dx - height * dy) / distance,
          inputTip[1] + (offset * dy + height * dx) / distance
        ];
        drawing += link(upperPivot, outputTip, C.blue, 10) + link(inputTip, outputTip, C.orange, 12);
        pivots.push(outputTip);
        message = outerLength === towerLength && outputLength === inputLength
          ? "Parallel four-bar. The outer link stays parallel to the tower as the arms move."
          : `The outer link changes angle as the arms move. Match the outer link to the tower (${towerLength}) and the output arm to the input arm (${inputLength}) to make it parallel.`;
      }
      for (const [x, y] of pivots) {
        drawing += `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>`;
      }
      svg.innerHTML = drawing;
      if (status.textContent !== message) status.textContent = message;
    }

    function stop() {
      window.clearInterval(timer);
      timer = undefined;
      play.textContent = "Play";
    }

    function updateMotionPreference() {
      if (reducedMotion.matches) stop();
      play.hidden = reducedMotion.matches;
      $(".fb-motion-note", el).hidden = !reducedMotion.matches;
    }

    settings.forEach(([input]) => input.addEventListener("input", () => {
      stop();
      draw();
    }));
    $(".fb-par", el).addEventListener("click", () => {
      stop();
      outerLink.value = towerLength;
      outputArm.value = inputLength;
      draw();
    });
    play.addEventListener("click", () => {
      if (timer !== undefined) {
        stop();
        return;
      }
      play.textContent = "Pause";
      timer = window.setInterval(() => {
        const current = Number(angle.value);
        if (current >= Number(angle.max)) direction = -1;
        if (current <= Number(angle.min)) direction = 1;
        angle.value = current + direction;
        draw();
      }, 35);
    });
    reducedMotion.addEventListener("change", updateMotionPreference);
    updateMotionPreference();
    draw();
  });

  // ---------- 5. Laser hole compensation ----------
  $$(".holecomp").forEach(el => {
    el.innerHTML = `<div class="rc-row"><label>Target diameter <select class="hc-n"><option value="0.170">#8 screw clearance · 0.170 in</option><option value="0.180">#8 screw, easier fit · 0.180 in</option><option value="custom">Custom…</option></select></label></div>
      <div class="rc-row" hidden><label>Custom diameter (in) <input type="text" inputmode="decimal" class="hc-c" value="0.250" size="6"></label></div>
      <div class="rc-row"><label>Measured kerf (in) <input type="text" inputmode="decimal" class="hc-k" value="0.008" size="6"></label></div>
      <div class="rc-out" aria-live="polite" aria-atomic="true"><div><b>Draw this diameter</b><span class="hc-d"></span></div><div><b>Target cut diameter</b><span class="hc-r"></span></div></div>
      <p class="sim__say hc-status" role="status"></p>`;
    const target = $(".hc-n", el), custom = $(".hc-c", el), kerf = $(".hc-k", el);
    const drawn = $(".hc-d", el), finished = $(".hc-r", el), status = $(".hc-status", el);
    const decimal = /^\d*\.?\d+$/;

    function calc() {
      const useCustom = target.value === "custom";
      custom.closest(".rc-row").hidden = !useCustom;
      const diameterText = useCustom ? custom.value.trim() : target.value;
      const kerfText = kerf.value.trim();
      const diameter = Number(diameterText), kerfWidth = Number(kerfText);
      const validDiameter = decimal.test(diameterText) && Number.isFinite(diameter) && diameter > 0;
      const validKerf = decimal.test(kerfText) && Number.isFinite(kerfWidth);
      const drawnDiameter = f3(diameter - kerfWidth);
      const validDifference = validDiameter && validKerf && Number(drawnDiameter) > 0;
      custom.setAttribute("aria-invalid", String(useCustom && !validDiameter));
      kerf.setAttribute("aria-invalid", String(!validKerf || (validDiameter && !validDifference)));
      drawn.textContent = validDifference ? `${drawnDiameter} in` : "—";
      finished.textContent = validDifference ? `${f3(diameter)} in` : "—";

      let message = "Confirm the fit on a test coupon before cutting your plate.";
      if (!validDiameter) message = "Enter a positive target diameter in inches.";
      else if (!validKerf) message = "Enter a measured kerf of zero or more in inches.";
      else if (!validDifference) message = "Use a kerf smaller than the target diameter. The drawn diameter must round to at least 0.001 in.";
      if (status.textContent !== message) status.textContent = message;
    }
    [target, custom, kerf].forEach(control => control.addEventListener("input", calc));
    calc();
  });

  // ---------- 7. TinkerCAD workplane → SVG export ----------
  $$(".workplanesim").forEach(el => {
    el.innerHTML = `<div class="rc-row"><label><input type="checkbox" class="wp-on" checked> Plate sits on the workplane</label>
      <label><input type="checkbox" class="wp-hole" checked> Screw-hole cylinders set to <b>Hole</b></label>
      <label>Team number <select class="wp-txt"><option value="raised">raised 1 mm on top</option><option value="cut">set to Hole, through the plate</option></select></label></div>
      <svg class="rc-svg" viewBox="0 0 640 300" role="img" aria-label="Side view of a TinkerCAD design above the workplane, and the SVG outline it exports"></svg>
      <p class="sim__say wp-say" aria-live="polite"></p>`;
    const svg = $("svg", el);
    function draw() {
      const on = $(".wp-on", el).checked, hole = $(".wp-hole", el).checked, txt = $(".wp-txt", el).value;
      const s = 3, x0 = 40, wy = 200, lift = on ? 0 : 5, th = 3; // mm scale 3 px/mm, plate 76.2 x 50.8 mm
      let g = `<text x="40" y="22" font-size="14" font-weight="800" fill="${C.navy}">Side view</text><text x="360" y="22" font-size="14" font-weight="800" fill="${C.navy}">What the SVG gets (top view)</text>`;
      g += `<line x1="20" y1="${wy}" x2="300" y2="${wy}" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 5"/><text x="22" y="${wy + 18}" font-size="12" fill="${C.blue}">workplane (z = 0)</text>`;
      const py = wy - (lift + th) * s;
      g += `<rect x="${x0}" y="${py}" width="${76.2 * s}" height="${th * s}" fill="${C.tan}" stroke="${C.orange}" stroke-width="2"/>`;
      [12.7, 63.5].forEach(hx => g += `<rect x="${x0 + (hx - 2.2) * s}" y="${py - 6}" width="${4.4 * s}" height="${th * s + 12}" fill="${hole ? "none" : C.steel2}" stroke="${C.gray}" stroke-width="1.5" stroke-dasharray="${hole ? "4 3" : "0"}"/>`);
      const ty = txt === "raised" ? py - 1 * s : py;
      g += `<rect x="${x0 + 26 * s}" y="${ty}" width="${24 * s}" height="${txt === "raised" ? 1 * s : th * s}" fill="${txt === "raised" ? C.navy : "none"}" stroke="${C.navy}" stroke-width="1.5" stroke-dasharray="${txt === "raised" ? "0" : "4 3"}"/>`;
      // top view
      const tx = 360, ty0 = 60, k = 3;
      let out = "", say;
      if (!on) { out = `<text x="${tx + 114}" y="${ty0 + 80}" font-size="15" font-weight="700" fill="${C.red}" text-anchor="middle">empty: nothing crosses z = 0</text>`; say = "Nothing touches the workplane, so the SVG comes out empty. Drop the plate to the workplane (press D), then export again."; }
      else {
        out = `<rect x="${tx}" y="${ty0}" width="${76.2 * k}" height="${50.8 * k}" fill="none" stroke="red" stroke-width="2"/>`;
        if (hole) [12.7, 63.5].forEach(hx => out += `<circle cx="${tx + hx * k}" cy="${ty0 + 25.4 * k}" r="${2.2 * k}" fill="none" stroke="red" stroke-width="2"/>`);
        if (txt === "cut") out += `<text x="${tx + 38.1 * k}" y="${ty0 + 25.4 * k + 9}" font-size="28" font-weight="800" fill="none" stroke="red" stroke-width="1.5" text-anchor="middle">2822</text>`;
        say = (hole ? "Both screw holes export as cut lines. " : "The cylinders are Solid, so they merge into the plate: no hole outlines. Set them to Hole and group. ") +
              (txt === "raised" ? "The raised number sits above z = 0, so it doesn't export. To mark it, engrave it in the laser software instead." : "The number is cut through, so it exports. Watch out: the middles of characters like 8, 0, A, and O fall out. Use a stencil font, or engrave instead.");
      }
      svg.innerHTML = g + out; $(".wp-say", el).textContent = say;
    }
    $$("input,select", el).forEach(x => x.addEventListener("input", draw)); draw();
  });

  // ---------- 6. Design review checklist ----------
  $$(".reviewsim").forEach(el => {
    const items = (el.dataset.items || "Solves the job in your design brief|Fits inside the robot's size limit (check the current game manual)|Every hole is on the 0.5 in pattern|Custom plastic: Delrin or polycarbonate, 0.070 in or thinner, 12 pieces or fewer (R24). No printed robot parts|Gear ratio chosen and explained with numbers|Moves through its full range with no interference|Named versions saved for each revision|Drawing or screenshots ready for the engineering notebook").split("|");
    el.innerHTML = `<div class="rc-check">${items.map((t, i) => `<label><input type="checkbox" data-i="${i}"> ${t}</label>`).join("")}</div><p class="sim__say rv-say" aria-live="polite"></p>`;
    const upd = () => { const n = $$("input:checked", el).length; $(".rv-say", el).innerHTML = n === items.length ? `<strong style="color:${C.green}">Ready for design review.</strong> Bring your notebook pages and your Onshape link.` : `${n} of ${items.length} checked. Fix the rest before your design review.`; };
    $$("input", el).forEach(i => i.addEventListener("change", upd)); upd();
  });
})();
