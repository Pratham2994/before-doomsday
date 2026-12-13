const id = new URLSearchParams(location.search).get("id");
const title = TITLES.find(t => t.id === id);
const page = title || GUIDES.find(g => g.id === id);
const main = document.querySelector(".story");
const head = document.querySelector(".head");

// Each file in story/ calls story() with its text:
// "# Section", "## Part", "- list item", "> youtube-id | what it shows",
// and "@ Name | role" followed by "powers: ..." lines.
function story(text) {
  const contents = [];
  const out = [];
  let list = false;
  let person = false;
  const heading = (level, words) => {
    const anchor = words.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + contents.length;
    contents.push([level, words, anchor]);
    return `<h${level} id="${anchor}">${inline(words)}</h${level}>`;
  };
  for (const line of text.trim().split("\n").map(l => l.trim()).filter(Boolean)) {
    const isItem = line.startsWith("- ");
    if (list && !isItem) { out.push("</ul>"); list = false; }
    const field = person && line.match(/^([a-z ]+): (.+)$/);
    if (person && !field) { out.push("</dl></section>"); person = false; }

    if (field) out.push(`<dt>${field[1][0].toUpperCase() + field[1].slice(1)}</dt><dd>${inline(field[2])}</dd>`);
    else if (line.startsWith("## ")) out.push(heading(3, line.slice(3)));
    else if (line.startsWith("# ")) out.push(heading(2, line.slice(2)));
    else if (line.startsWith("@ ")) {
      const [name, role] = line.slice(2).split(" | ");
      out.push(`<section class="person-card">${heading(3, name)}<p class="role">${inline(role)}</p><dl>`);
      person = true;
    } else if (line.startsWith("> ")) {
      const [video, words] = line.slice(2).split(" | ");
      const label = escapeHtml(words);
      out.push(`<figure class="clip"><button type="button" data-video="${video}" aria-label="Play the clip: ${label}"><img src="https://i.ytimg.com/vi/${video}/hqdefault.jpg" alt="" width="480" height="270" loading="lazy"></button><figcaption>${label} <a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener">Open on YouTube</a></figcaption></figure>`);
    } else if (isItem) {
      if (!list) { out.push("<ul>"); list = true; }
      out.push(`<li>${inline(line.slice(2))}</li>`);
    } else out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push("</ul>");
  if (person) out.push("</dl></section>");

  main.innerHTML = out.join("") + ending();
  document.querySelector(".contents ul").innerHTML = contents
    .map(([level, words, anchor]) => `<li${level === 3 ? ' class="sub"' : ""}><a href="#${anchor}">${escapeHtml(words)}</a></li>`).join("");
  if (title) main.querySelector("[data-done]").addEventListener("change", e => setDone(id, e.target.checked));
  main.addEventListener("click", e => {
    const button = e.target.closest("[data-video]");
    if (!button) return;
    // YouTube shows error 153 inside a page opened from a file, so go to YouTube itself.
    if (location.protocol === "file:") button.closest("figure").querySelector("a").click();
    else button.replaceWith(player(button));
  });
  const isBack = performance.getEntriesByType("navigation")[0].type !== "navigate";
  if (location.hash && !isBack) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  markPlace();
  for (const type of ["scroll", "hashchange"]) addEventListener(type, markPlace);
}

// Nothing but the picture comes from YouTube until the reader starts a clip.
function player(button) {
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;
  frame.title = button.getAttribute("aria-label");
  frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  return frame;
}

function ending() {
  const all = title ? TITLES : GUIDES;
  const at = all.indexOf(page);
  const link = (p, label) => p ? `<a href="read.html?id=${p.id}">${label}: ${escapeHtml(p.name)}</a>` : "<span></span>";
  const tick = title ? `<p><label class="button"><input type="checkbox" data-done${done.has(id) ? " checked" : ""}> I finished this one</label></p>` : "";
  return `${tick}<nav class="next" aria-label="More pages">${link(all[at - 1], "Before")}${link(all[at + 1], "Next")}</nav>`;
}

if (!page) {
  document.querySelector(".contents").remove();
  main.innerHTML = `<h2>This page does not exist</h2><p>Go back to <a href="index.html">all titles</a>.</p>`;
} else {
  document.title = `${page.name}: the full story`;
  if (title) head.dataset.need = title.need;
  head.firstElementChild.innerHTML = title
    ? `<h1>${escapeHtml(page.name)}</h1><p class="facts"><span class="tag">${NEEDS[title.need].label}</span> ${title.year}, ${title.kind}, ${title.universe}</p><p>${escapeHtml(page.why)}</p>${title.inDoomsday.length ? `<p><strong>In Doomsday:</strong> ${escapeHtml(title.inDoomsday.join(", "))}</p>` : ""}`
    : `<h1>${escapeHtml(page.name)}</h1><p>${escapeHtml(page.why)}</p>`;
  const script = document.createElement("script");
  script.src = `story/${id}.js`;
  script.onerror = () => { main.innerHTML = `<p>The story did not load. Check your connection, then reload the page.</p>`; };
  document.body.append(script);
}
