/* DEVELOPMENT ONLY: names the segment and the photos on screen, in the top corner.
   Shows on your own computer, or on the live site if you add ?dev to the address.
   Press N to hide or show it.

   When you finish: delete this file, and the dev-label.js line near the end of index.html. */
(() => {
  const local = ["", "localhost", "127.0.0.1"].includes(location.hostname) || /^(192\.168|10)\./.test(location.hostname);
  if (!local && !new URLSearchParams(location.search).has("dev")) return;

  const box = document.createElement("div");
  box.style.cssText = "position:fixed;top:14px;left:14px;z-index:9;padding:10px 14px;background:rgba(0,0,0,.78);color:#fff;" +
    "border-radius:4px;pointer-events:none;white-space:pre;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace";
  const title = document.createElement("div"), files = document.createElement("div");
  title.style.cssText = "font-size:22px;font-weight:700;line-height:1.3";
  box.append(title, files); document.body.append(box);
  addEventListener("keydown", (e) => { if (e.key.toLowerCase() === "n") box.hidden = !box.hidden; });

  const file = (img) => img ? decodeURI(img.src).split("/paintings/")[1] : "none";
  (function show() {
    const s = SCENES[index], n = frameCount(s);
    title.textContent = `${index + 1}/${SCENES.length} ${s.name}`;
    files.textContent = `object      ${file(pick(s.obj, view.frame, n))}\nbackground  ${file(pick(s.bg, view.frame, n))}` +
      `\n${s.gesture}, ${Math.min(sceneTime, s.seconds).toFixed(1)}s of ${s.seconds}s`;
    requestAnimationFrame(show);
  })();
})();
