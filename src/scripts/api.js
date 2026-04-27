import { projectData, taskData, profileSeed } from "./data.js";

export async function fetchProjects() {
  // TODO: Replace with real API endpoint when backend is available.
  return new Promise((resolve) => {
    setTimeout(() => resolve(projectData), 260);
  });
}

export async function fetchTasks() {
  // TODO: Integrate this call with board refresh after drag-and-drop.
  return Promise.resolve(taskData);
}

export async function fetchProfile() {
  // TODO: Add network and error simulation to make this closer to real APIs.
  return Promise.resolve(profileSeed);
}
