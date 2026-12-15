/* ============================================================
   screencasts.js: Onshape video help inside each build step.
   1. "See it in Onshape" clips: a YouTube video loads only when
      the student presses Play (privacy-enhanced embed).
   2. Recording slots: <figure class="rc-slot" data-src="media/x.mp4">
      stays hidden until that file exists in docs/media. Drop in a
      recording with the scripted file name and it appears, with its
      poster (x-poster.jpg) and captions (x.vtt) if you add them.
   ============================================================ */
(function () {
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  document.querySelectorAll(".yt[data-yt]").forEach(box => {
    const id = box.dataset.yt;
    const start = parseInt(box.dataset.start || "0", 10);
    const title = box.dataset.title || "Onshape video";
    const startLabel = start ? `from ${fmt(start)}` : "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt__play";
    btn.setAttribute("aria-label", startLabel ? `Play video: ${title} ${startLabel}` : `Play video: ${title}`);
    btn.innerHTML = `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` +
      `<span class="yt__btn" aria-hidden="true">▶</span>` +
      (startLabel ? `<span class="yt__from">${startLabel}</span>` : "");
    btn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1${start ? "&start=" + start : ""}`;
      f.title = title;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      box.replaceChildren(f);
      f.focus();
    });
    box.replaceChildren(btn);
  });

  document.querySelectorAll("figure.rc-slot[data-src]").forEach(async fig => {
    const src = fig.dataset.src;
    const base = src.replace(/\.mp4$/, "");
    const exists = async u => {
      try { return (await fetch(u, { method: "HEAD", cache: "no-store" })).ok; } catch { return false; }
    };
    if (!(await exists(src))) return;
    const v = document.createElement("video");
    v.controls = true; v.preload = "metadata"; v.playsInline = true;
    v.setAttribute("aria-label", fig.dataset.label || "Onshape screencast");
    if (await exists(base + "-poster.jpg")) v.poster = base + "-poster.jpg";
    v.innerHTML = `<source src="${src}" type="video/mp4">`;
    if (await exists(base + ".vtt")) {
      v.insertAdjacentHTML("beforeend", `<track kind="captions" src="${base}.vtt" srclang="en" label="English" default>`);
    }
    fig.prepend(v);
    fig.hidden = false;
  });
})();
