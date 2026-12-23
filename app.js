const form = document.getElementById("task-form");
const subjectEl = document.getElementById("subject");
const inputEl = document.getElementById("task-input");
const listEl = document.getElementById("task-list");
const totalEl = document.getElementById("total-count");
const doneEl = document.getElementById("done-count");
const pendingEl = document.getElementById("pending-count");

const STORAGE_KEY = "hsc_study_tracker_tasks";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function render() {
  listEl.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("completed");

    const left = document.createElement("div");
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = task.subject;

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    left.appendChild(badge);
    left.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.done ? "Undo" : "Done";
    toggleBtn.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveAndRender();
    });

    const delBtn = document.createElement("button");
    delBtn.className = "del";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveAndRender();
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);
    listEl.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  totalEl.textContent = tasks.length;
  doneEl.textContent = doneCount;
  pendingEl.textContent = tasks.length - doneCount;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  tasks.push({ subject: subjectEl.value, text, done: false });
  inputEl.value = "";
  saveAndRender();
});

render();
