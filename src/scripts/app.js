import { createButton } from "../components/ui-components.js";
import { initNavbar } from "./navbar.js";
import { initProjects } from "./projects.js";
import { initTaskBoard } from "./board.js";
import { initProfileSection } from "./profile.js";

function initHeroActions() {
  const heroActions = document.getElementById("hero-actions");
  if (!heroActions) {
    return;
  }

  const exploreButton = createButton(
    "Explore Projects",
    "primary",
    "explore-projects-btn",
  );
  const contributeButton = createButton(
    "How to Contribute",
    "secondary",
    "contribute-btn",
  );

  heroActions.appendChild(exploreButton);
  heroActions.appendChild(contributeButton);

  exploreButton.addEventListener("click", () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  });

  contributeButton.addEventListener("click", () => {
    document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
  });
}

async function initApp() {
  initNavbar();
  initHeroActions();
  await initProjects();
  await initTaskBoard();
  await initProfileSection();

  // FIXME: Some spacing and nav behavior still need refinement on very small screens.
}

initApp();
