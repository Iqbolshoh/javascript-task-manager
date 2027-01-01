const STORAGE_KEY = "tasks";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((t) => t && typeof t.text === "string")
      .map((t) => ({ text: t.text, done: Boolean(t.done) }));
  } catch {
    return [];
  }
}

let tasks = loadTasks();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById("taskList");
  list.replaceChildren();

  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const text = document.createElement("button");
    text.type = "button";
    text.className = "task-text";
    text.dataset.action = "toggle";
    text.dataset.index = i;
    text.textContent = t.text;
    text.setAttribute("aria-pressed", t.done);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "task-delete";
    remove.dataset.action = "remove";
    remove.dataset.index = i;
    remove.textContent = "X";
    remove.setAttribute("aria-label", `Delete task: ${t.text}`);

    li.append(text, remove);
    list.append(li);
  });
}

function addTask(event) {
  event.preventDefault();
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  input.value = "";
  save();
  render();
}

document.getElementById("taskForm").addEventListener("submit", addTask);

document.getElementById("taskList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const i = Number(button.dataset.index);
  if (!tasks[i]) return;

  if (button.dataset.action === "toggle") tasks[i].done = !tasks[i].done;
  if (button.dataset.action === "remove") tasks.splice(i, 1);
  save();
  render();
});

render();
