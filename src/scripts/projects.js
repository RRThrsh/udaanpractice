import { createModal, createProjectCard } from "../components/ui-components.js";
import { fetchProjects } from "./api.js";

function renderProjects(projects) {
  const projectGrid = document.getElementById("project-grid");
  if (!projectGrid) {
    return;
  }

  projectGrid.innerHTML = "";
  projects.forEach((project) => {
    projectGrid.appendChild(createProjectCard(project));
  });
}

function bindProjectModal() {
  const modalRoot = document.getElementById("modal-root");
  const openModalButton = document.getElementById("open-project-modal");

  if (!modalRoot || !openModalButton) {
    return;
  }

  openModalButton.addEventListener("click", () => {
    const modal = createModal({
      title: "Create Project",
      bodyHTML: `
        <p>Share a project idea with your team.</p>
        <label for="project-name">Project Name</label>
        <input id="project-name" type="text" placeholder="Ex: Smart Attendance" />
        <p class="form-note">Submission flow intentionally left incomplete.</p>
      `,
    });

    modalRoot.innerHTML = "";
    modalRoot.appendChild(modal);

    const closeButton = document.getElementById("close-modal");
    closeButton?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
  });
}

function bindSearchAndFilter() {
  const searchInput = document.getElementById("project-search-input");
  const statusFilter = document.getElementById("project-status-filter");

  if (!searchInput || !statusFilter) {
    return;
  }

  // TODO: Implement search functionality here.
  // TODO: Add filter-by-status logic and combine with search query.
  searchInput.addEventListener("input", () => {
    console.info("Search interaction captured. Filtering logic is pending.");
  });

  statusFilter.addEventListener("change", () => {
    console.info("Status filter changed. Filtering logic is pending.");
  });
}

export async function initProjects() {
  const projects = await fetchProjects();
  renderProjects(projects);
  bindProjectModal();
  bindSearchAndFilter();
}
