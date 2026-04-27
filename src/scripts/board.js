import { createTaskItem } from "../components/ui-components.js";
import { fetchTasks } from "./api.js";

function buildColumn(title, key, tasks) {
  const section = document.createElement("section");
  section.className = "board-column";
  section.id = `column-${key}`;

  const heading = document.createElement("h3");
  heading.textContent = title;

  const list = document.createElement("ul");
  list.className = "task-list";
  list.id = `task-list-${key}`;

  tasks.forEach((task) => {
    list.appendChild(createTaskItem(task));
  });

  section.appendChild(heading);
  section.appendChild(list);
  return section;
}

export async function initTaskBoard() {
  const taskBoard = document.getElementById("task-board");
  if (!taskBoard) {
    return;
  }

  const tasks = await fetchTasks();

  taskBoard.innerHTML = "";
  taskBoard.appendChild(buildColumn("To Do", "todo", tasks.todo));
  taskBoard.appendChild(
    buildColumn("In Progress", "inProgress", tasks.inProgress),
  );
  taskBoard.appendChild(buildColumn("Done", "done", tasks.done));

  // TODO: Add drag-and-drop behavior so tasks can move across columns.
  // FIXME: Mobile touch-based drag interactions are not handled yet.
}
