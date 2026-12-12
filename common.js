const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const done = new Set(JSON.parse(localStorage.getItem("done") || "[]"));

function setDone(id, isDone) {
  if (isDone) done.add(id);
  else done.delete(id);
  localStorage.setItem("done", JSON.stringify([...done]));
}

const nameOf = id => [...TITLES, ...GUIDES].find(t => t.id === id).name;

// Story text supports **bold** and [[title-id]] or [[title-id|shown words]].
const inline = s => escapeHtml(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id, words) => `<a href="read.html?id=${id}">${words || escapeHtml(nameOf(id))}</a>`);
