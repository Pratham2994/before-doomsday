const form = document.querySelector(".filters");
const box = document.getElementById("titles");
const buttons = form.querySelectorAll("[data-order]");
let order = "need";

const fill = (name, options) => form[name].append(...options.map(([value, label]) => new Option(label, value)));
fill("need", NEEDS.slice(1).map((n, i) => [i + 1, n.label]));
fill("universe", UNIVERSES.map(u => [u.name, u.name]));
fill("topic", [...new Set(TITLES.flatMap(t => t.topics))].sort((a, b) => a.localeCompare(b)).map(t => [t, t]));

const haystack = new Map(TITLES.map(t => [t.id, plain([t.name, t.year, t.why, t.line, t.universe, ...t.topics, ...t.inDoomsday, NAMES[t.id]].join(" "))]));

// The history entry keeps the filters, so Back and Forward bring them back with the scroll place.
const more = form.querySelector("details");
function save() {
  history.replaceState({ order, open: more.open, fields: [...new FormData(form)] }, "");
}
if (history.state) {
  order = history.state.order;
  more.open = history.state.open;
  for (const [name, value] of history.state.fields) {
    if (form[name].type === "checkbox") form[name].checked = true;
    else form[name].value = value;
  }
}
more.addEventListener("toggle", save);

function matches(t) {
  const words = plain(form.text.value).split(" ").filter(Boolean);
  return words.every(w => haystack.get(t.id).includes(w))
    && (!form.need.value || t.need === +form.need.value)
    && (!form.universe.value || t.universe === form.universe.value)
    && (!form.kind.value || t.kind === form.kind.value)
    && (!form.topic.value || t.topics.includes(form.topic.value))
    && (!form.doomsday.checked || t.inDoomsday.length)
    && (!form.left.checked || !done.has(t.id));
}

const row = t => `
  <li class="row${done.has(t.id) ? " is-done" : ""}" data-need="${t.need}">
    <div>
      <h3><a href="read.html?id=${t.id}">${escapeHtml(t.name)}</a> <span class="year">${t.year}</span></h3>
      <p>${escapeHtml(t.line)}</p>
      <div class="tags">
        ${t.inDoomsday.map(p => `<span class="person">${escapeHtml(p)}</span>`).join("")}
        <span>${t.universe}</span><span>${t.kind}</span>
        ${t.topics.map(x => `<button type="button" data-topic="${escapeHtml(x)}">${escapeHtml(x)}</button>`).join("")}
      </div>
    </div>
    <div class="side">
      <span class="tag">${NEEDS[t.need].label}</span>
      <label class="done"><input type="checkbox" aria-label="Done: ${escapeHtml(t.name)}" data-id="${t.id}"${done.has(t.id) ? " checked" : ""}> Done</label>
    </div>
  </li>`;

function group(name, note, titles, need) {
  const shown = titles.filter(matches);
  if (!shown.length) return "";
  return `
    <section${need ? ` data-need="${need}"` : ""}>
      <div class="band">
        <h2>${name}</h2>
        <p>${note}</p>
        <span class="count">${titles.filter(t => done.has(t.id)).length} of ${titles.length} done</span>
      </div>
      <ul class="list">${shown.map(row).join("")}</ul>
    </section>`;
}

function render() {
  save();
  for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.order === order);
  const html = order === "need"
    ? NEEDS.slice(1).map((n, i) => group(n.label, n.note, TITLES.filter(t => t.need === i + 1), i + 1))
    : UNIVERSES.map(u => group(u.name, u.about, u.ids.map(id => TITLES.find(t => t.id === id))));
  box.innerHTML = html.join("") || `<p class="empty">No title matches. Clear the search or change a filter.</p>`;
  document.getElementById("count").textContent = `${TITLES.filter(matches).length} of ${TITLES.length} titles`;
}

form.addEventListener("input", render);
form.addEventListener("submit", e => e.preventDefault());

for (const b of buttons) b.addEventListener("click", () => {
  order = b.dataset.order;
  render();
});

box.addEventListener("change", e => {
  const at = [...box.querySelectorAll("[data-id]")].indexOf(e.target);
  setDone(e.target.dataset.id, e.target.checked);
  render();
  const ticks = box.querySelectorAll("[data-id]");
  (ticks[at] || ticks[ticks.length - 1])?.focus();
});

box.addEventListener("click", e => {
  const topic = e.target.dataset.topic;
  if (!topic) return;
  form.topic.value = topic;
  more.open = true;
  render();
  form.topic.focus({ preventScroll: true });
  box.scrollIntoView();
});

render();

// Back can show this page as it was, with old ticks.
addEventListener("pageshow", () => { loadDone(); render(); });
