const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Without storage (blocked or broken) the ticks last until the page closes.
let done = new Set();
function loadDone() {
  try { done = new Set(JSON.parse(localStorage.getItem("done") || "[]")); } catch {}
}
loadDone();

function setDone(id, isDone) {
  loadDone();
  if (isDone) done.add(id);
  else done.delete(id);
  try { localStorage.setItem("done", JSON.stringify([...done])); } catch {}
}

// Search text: "spiderman" must find "Spider-Man", and a phone types a curly apostrophe.
const plain = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, "");

if (matchMedia("(min-width: 62rem)").matches) document.querySelector("details")?.setAttribute("open", "");

const nameOf = id => [...TITLES, ...GUIDES].find(t => t.id === id).name;

// Story text supports **bold** and [[title-id]] or [[title-id|shown words]].
const inline = s => escapeHtml(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id, words) => `<a href="read.html?id=${id}">${words || escapeHtml(nameOf(id))}</a>`);

// Lights up the link in the side index for the part on screen.
function markPlace() {
  const index = document.querySelector(".contents");
  const links = [...index.querySelectorAll("a")];
  const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - 2;
  const y = a => document.getElementById(a.hash.slice(1)).getBoundingClientRect().top;
  const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  // A heading counts as soon as it is in the top third, before it reaches the top bar.
  // The last headings cannot get that high, so at the end a clicked one wins.
  const here = atEnd ? links.find(a => a.hash === location.hash && y(a) >= top) || links.at(-1)
    : links.find(a => y(a) >= top && y(a) < innerHeight / 3) || links.findLast(a => y(a) < top) || links[0];
  const before = index.querySelector("[aria-current]");
  if (here === before) return;
  before?.removeAttribute("aria-current");
  here?.setAttribute("aria-current", "location");
  if (here) index.scrollTop = here.offsetTop - index.clientHeight / 2;
}
