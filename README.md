# HH-SECUR-i

HH-SECUR-i is a bilingual (Finnish and English) web application for assessing
risks in international research, education, and mobility collaborations. The
repository contains the React frontend and offline Python data-preparation
scripts. The application backend is a separate service.

## Repository contents

- [`hh-securi/`](hh-securi/): React, TypeScript, and Vite frontend. See its
  [README](hh-securi/README.md) for routes, local setup, API configuration,
  tests, and deployment.
- [`file-parser/`](file-parser/): Python scripts for combining country risk
  data and preparing country/organization data files. See its
  [README](file-parser/README.md) for data sources and run order.
- [`.github/workflows/azure-frontend-dev.yml`](.github/workflows/azure-frontend-dev.yml):
  builds and deploys the frontend when changes are pushed to `dev`, or when
  the workflow is manually started.

## Getting started

To run the frontend locally, see [`hh-securi/README.md`](hh-securi/README.md)
for setup, API configuration, and tests. To regenerate the country and
organization data files, see [`file-parser/README.md`](file-parser/README.md).

## Deployed frontend

The development workflow deploys to
<https://devhhsecurifrontendd.z1.web.core.windows.net/login>. It requires the
`AZURE_STORAGE_CONNECTION_STRING` GitHub Actions secret. The optional
`VITE_BACKEND_URL` Actions variable selects the backend URL at build time; when
it is not set, the frontend uses its configured default. See the frontend
README for details.
Only the dev `default_user` and `default_admin` accounts work there.

## Important scope

The backend and database live in a separate repository,
[HH-SECUR-be](https://github.com/haagahelia/HH-SECUR-be). The frontend expects
it to provide authentication, form content, country and organization data, risk
calculation, report storage, and admin endpoints. Risk scores shown by the
application are returned by the backend; the country scoring helpers in the
frontend are legacy code and are not part of the active calculation flow.
