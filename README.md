# DevHub - Student Collaboration Platform (Frontend Only)

DevHub is a beginner-friendly frontend project designed to simulate a real team workflow. Students can explore projects, view a task board, and manage profile details while practicing GitHub collaboration through issues and pull requests.

## Why This Project Exists

- Practice clean HTML, CSS, and JavaScript architecture.
- Learn modular frontend development without frameworks.
- Create a contribution-friendly codebase for beginners.
- Simulate a real open-source team environment.

## Tech Stack

- HTML5
- CSS3 (Flexbox + Grid + CSS variables)
- Vanilla JavaScript (ES modules)

No build tools are required. Open `index.html` directly in a browser.

## Install

```bash

git clone https://github.com/UdaanGGV/udaanpractice.git
cd udaanpractice

```

## Project Structure

```
/src
  /components
    ui-components.js
  /styles
    main.css
  /scripts
    api.js
    app.js
    board.js
    data.js
    navbar.js
    profile.js
    projects.js
index.html
README.md
```

## Implemented UI (Partial)

- Navbar with logo and navigation links.
- Hero section with call-to-action buttons.
- Project listing cards.
- Task/Issue board columns: To Do, In Progress, Done.
- Simple profile section with basic form.
- Footer.

## Intentionally Incomplete (For Contributor Practice)

The following items are intentionally left unfinished using TODO/FIXME comments in code:

- Dark mode toggle UI exists, functionality missing.
- Task drag-and-drop is not implemented.
- Form validation is basic and incomplete.
- Mobile responsiveness is partial.
- Project search/filter logic is not implemented.
- API simulation uses dummy JSON and partial integration.

## Contribution Guide

1. Fork this repository.
2. Create a feature branch (`feat/your-task-name`).
3. Solve one issue from the list below.
4. Commit with clear messages.
5. Submit a pull request with screenshots and testing notes.

## Sample Beginner-Friendly Issues

1. Implement project search logic in `projects.js`.
2. Add status filter logic and combine with search.
3. Replace dark mode alert with working theme switcher.
4. Persist dark mode preference in `localStorage`.
5. Add drag-and-drop for task cards between columns.
6. Add keyboard-accessible task move actions.
7. Improve mobile navbar behavior below 520px.
8. Fix card overflow issue on narrow devices.
9. Add robust form validation messages for profile form.
10. Add reusable input validation utility module.
11. Hook profile save action to simulated API function.
12. Add loading/error states to project and task sections.
13. Add ARIA improvements for modal and board interactions.
14. Add unit-like sanity checks using plain browser scripts.
15. Create a searchable issue counter in project toolbar.

## Notes for Maintainers

- Keep changes small and focused by feature.
- Prefer reusable component functions over repeated markup.
- Preserve TODO/FIXME comments unless the related issue is solved.
