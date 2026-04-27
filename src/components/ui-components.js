export function createButton(label, variant = "secondary", id = "") {
  const button = document.createElement("button");
  button.className = `btn btn-${variant}`;
  button.type = "button";
  button.textContent = label;

  if (id) {
    button.id = id;
  }

  return button;
}

export function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.id = `project-${project.id}`;

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <span class="badge">${project.status}</span>
  `;

  return card;
}

export function createTaskItem(task) {
  const taskItem = document.createElement("li");
  taskItem.className = "task-item";
  taskItem.id = `task-${task.id}`;
  taskItem.draggable = false;
  taskItem.innerHTML = `
    <strong>${task.title}</strong>
    <p>${task.note}</p>
  `;
  return taskItem;
}

export function createModal({ title, bodyHTML }) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  const panel = document.createElement("section");
  panel.className = "modal-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");

  panel.innerHTML = `
    <h3>${title}</h3>
    <div>${bodyHTML}</div>
    <button class="btn btn-secondary" id="close-modal" type="button">Close</button>
  `;

  overlay.appendChild(panel);
  return overlay;
}
