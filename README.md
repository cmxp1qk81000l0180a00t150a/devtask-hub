# DevTask Hub

A local-first engineering workspace for planning software development tasks. A standalone Angular application with a dashboard, workflow board and searchable task list.

## Features

- Overview with task metrics, workflow counts and project progress.
- Four-column Kanban-style board with accessible status selectors.
- Create, edit and delete tasks; assign a project, priority, person and due date.
- Search across titles, descriptions, people, projects and IDs; combine filters.
- Local storage for tasks and light/dark theme; restore fictional demo data.
- Responsive layout, keyboard focus indicators, labeled forms and native modal dialog.

## Getting started

Requirements: Node.js 22.12 or later within the 22.x release line, npm.

```bash
npm install
npm start
```

Open `http://localhost:4200`. To build for production or run the tests:

```bash
npm run build
npm test
```

`npm test` uses Node's built-in test runner and TypeScript type stripping. It tests pure task-domain functions; it does not replace Angular compilation or browser testing. After the first install, commit the generated `package-lock.json` for reproducible builds.

## Structure

```text
src/
  main.ts                      Application bootstrap
  styles.css                   Tailwind and theme tokens
  app/
    app.component.ts           Presentation and interactions
    app.component.html         Accessible application views
    app.component.css          Responsive component styling
    task.model.ts              Types, validation and pure domain logic
    task.seed.ts               Fictional starter data
    task.store.ts              Signal-based state and local persistence
test/
  task.model.test.mjs          Domain unit tests
```

## Scope and next steps

This MVP is a single-user browser application. No server, authentication, synchronization, external API or real customer data is included. Status changes use a selector rather than drag-and-drop, so keyboard and touch users can perform the same operation. Future development could add project management, labels, sorting, activity history, automated browser tests and a backend.

The starter was prepared with AI assistance. Review and adapt the code before using it. The application contains fictional example data only; never commit secrets, tokens, private keys or third-party confidential data. No claim is made about eligibility for any external program.

## License

MIT — see [LICENSE](LICENSE). Third-party dependencies retain their respective licenses.
