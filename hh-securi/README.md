# HH-SECUR-i frontend

The frontend is a bilingual React 19 and TypeScript application built with
Vite. It collects information about an international collaboration, requests
the risk assessment from the backend, and lets signed-in users save, reopen,
edit, and delete reports. Admin users can also manage users, countries, and
organizations. Risk results can be downloaded as a PDF.

The backend is a separate service and is not included in this repository.
Country and organization data, form choices, authentication, report
persistence, and risk calculation are provided by its API.

## Requirements and local development

- Node.js 22 (the Docker image and deployment workflow use Node.js 22)
- npm

From this directory:

```sh
npm ci
npm run dev
```

Vite prints the local development URL. To check the production build and run
the focused unit tests:

```sh
npm run build
npm test
```

`npm run lint` runs ESLint and `npm run lint:fast` runs Oxlint. `npm run
preview` serves the built `dist/` output locally.

## Backend configuration

Set `VITE_BACKEND_URL` to the backend base URL before starting Vite or building
the frontend. If it is unset, the value in
[`src/config/backendUrl.ts`](src/config/backendUrl.ts) is used. Vite embeds
this value into the client bundle at build time; it is not a runtime setting.
Do not put credentials or other secrets in this variable.

The frontend calls the backend for:

- `POST /login` for sign-in;
- `GET /users`, `/countries`, `/organizations`, and `/formcontent` to populate
  the form;
- `POST /calculaterisk` to calculate the results;
- `/reports` to create, list, retrieve, update, and delete assessments;
- `/users`, `/countries`, and `/organizations` for admin data management.

Authenticated API calls use a bearer token. The frontend stores the signed-in
user and token in browser `localStorage`; a `401` response expires the local
session and returns the user to sign-in.

## Routes

All routes except `/login` require authentication. The `/admin/*` routes also
require the `admin` role.

| Route | Purpose |
| --- | --- |
| `/login` | Sign in |
| `/` | Create or edit a risk assessment |
| `/results` | View backend-calculated results, save the report, or download a PDF |
| `/my-assessments` | Search, sort, reopen, edit, and delete accessible reports |
| `/dashboard` | Dashboard with report and admin navigation |
| `/user` | View the signed-in user and log out |
| `/admin/users` | Manage user records (admin only) |
| `/admin/countries` | Manage country data (admin only) |
| `/admin/organizations` | Manage organization records (admin only) |

## Application structure

- [`src/Router.tsx`](src/Router.tsx) declares routes and authentication/role
  guards.
- [`src/context/AuthContext.tsx`](src/context/AuthContext.tsx) manages the
  signed-in user, token, and expired-session event.
- [`src/context/FormAnswersContext.tsx`](src/context/FormAnswersContext.tsx)
  holds the in-progress assessment while navigating between the form and
  results. The selected language is separately persisted in `localStorage`.
- [`src/Components/Form/`](src/Components/Form/) contains the assessment form
  and reusable choice controls.
- [`src/Components/Result/`](src/Components/Result/) displays API results and
  renders the downloadable PDF.
- [`src/services/`](src/services/) and [`src/util/`](src/util/) contain API
  calls, response normalization, and validation.

## Deployment

The repository's GitHub Actions workflow builds the app from `hh-securi/` and
uploads `dist/` to Azure Storage static website hosting on pushes to `dev`.
Set the repository Actions secret `AZURE_STORAGE_CONNECTION_STRING` for the
target storage account; configure `VITE_BACKEND_URL` as an Actions variable
when the default backend is not appropriate.

The [`Dockerfile`](Dockerfile) is an alternative container build. Supply
`VITE_BACKEND_URL` as a build argument; the Docker build intentionally fails
if it is missing. The resulting Nginx container serves the static frontend on
port 8080 and falls back to `index.html` for client-side routes.
