import { fetchProfile } from "./api.js";

function renderProfileCard(profile) {
  const profileCard = document.getElementById("profile-card");
  if (!profileCard) {
    return;
  }

  profileCard.innerHTML = `
    <h3>${profile.name}</h3>
    <p><strong>Role:</strong> ${profile.role}</p>
    <p><strong>Skills:</strong> ${profile.skills.join(", ")}</p>
    <p>${profile.bio}</p>
  `;
}

function bindProfileForm() {
  const form = document.getElementById("profile-form");
  const note = document.getElementById("form-note");

  if (!form || !note) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const displayName = document.getElementById("display-name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();

    if (!displayName || !email) {
      note.textContent = "Please fill required fields.";
      return;
    }

    // TODO: Add stronger form validation (email format, bio length, unsafe text).
    // TODO: Persist form values using API or local storage.
    note.textContent =
      "Profile saved locally for now. Full validation is pending.";
  });
}

export async function initProfileSection() {
  const profile = await fetchProfile();
  renderProfileCard(profile);
  bindProfileForm();
}
