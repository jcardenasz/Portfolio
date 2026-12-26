# Portfolio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Languages and theme

- **Languages:** English lives at `/…` and Spanish at `/es/…`; both are prerendered. UI text is in `src/app/i18n/translations.ts` (the Spanish object must match the English one, TypeScript enforces it). Data files use `{ en, es }` fields (`Localized` in `src/app/models/i18n.model.ts`). Guides: Spanish in `public/guides/`, English in `public/guides/en/` with the same file name. Use `i18n.path('/route')` for internal links so they keep the current language.
- **Theme:** colors are CSS variables in `src/styles.css` (`:root` is light, `[data-theme='dark']` is dark). Use `var(--…)` instead of hex values in component CSS. The inline script in `src/index.html` applies the saved or system theme before first paint.
- **Local SSR server:** `NG_ALLOWED_HOSTS=localhost npm run serve:ssr:Portfolio`; without it Angular falls back to client-side rendering.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Commits

The commits made in this project follow the next convention: 

🚀feat: Introduces a new feature (correlates with MINOR version increment) \
🛠️fix: Patches a bug (correlates with PATCH version increment) \
📄docs: Documentation only changes \
💅style: Code style changes (formatting, missing semicolons, etc.) \
🧨refactor: Code refactoring without changing functionality \
🐅perf: Performance improvements \
🥸test: Adding or updating tests \
🚧build: Changes to build system or dependencies \
⬆️ci: Changes to CI configuration files \
😴chore: Other changes that don't modify source or test files
