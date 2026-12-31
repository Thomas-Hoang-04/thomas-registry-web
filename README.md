# Thomas' Hub — Web

[![Version](https://img.shields.io/github/v/tag/Thomas-Hoang-04/thomas-registry-web?label=version)](https://github.com/Thomas-Hoang-04/thomas-registry-web/tags)
[![SemVer 2.0.0](https://img.shields.io/badge/semver-2.0.0-blue)](https://semver.org/spec/v2.0.0.html)

This is the web UI of Thomas' Hub. Use it to browse, check, and clean up a private Docker registry, on a phone or a desktop, in light or dark mode.

For development, you do not need the API. `yarn dev` answers every API call with sample data, and a test compares that data with real API responses. The UI is in English and Vietnamese, and another test makes sure that both languages have the same strings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Thomas-Hoang-04/thomas-registry/main/docs/images/overview-dark.webp">
  <img alt="The Overview page: totals, space by repository, storage cleanup, and images that need attention" src="https://raw.githubusercontent.com/Thomas-Hoang-04/thomas-registry/main/docs/images/overview-light.webp">
</picture>

## Tech stack

<p>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/-Next.js%2016-000000?logo=nextdotjs&logoColor=white"></a>
  <a href="https://react.dev/"><img alt="React 19" src="https://img.shields.io/badge/-React%2019-61DAFB?logo=react&logoColor=black"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/-Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white"></a>
  <a href="https://ui.shadcn.com/"><img alt="shadcn/ui" src="https://img.shields.io/badge/-shadcn%2Fui-000000?logo=shadcnui&logoColor=white"></a>
  <a href="https://tanstack.com/query"><img alt="TanStack Query" src="https://img.shields.io/badge/-TanStack%20Query-FF4154?logo=reactquery&logoColor=white"></a>
  <a href="https://biomejs.dev/"><img alt="Biome" src="https://img.shields.io/badge/-Biome-60A5FA?logo=biome&logoColor=white"></a>
  <a href="https://vitest.dev/"><img alt="Vitest" src="https://img.shields.io/badge/-Vitest-6E9F18?logo=vitest&logoColor=white"></a>
  <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/-Playwright-2EAD33"></a>
  <a href="https://www.docker.com/"><img alt="Docker" src="https://img.shields.io/badge/-Docker-2496ED?logo=docker&logoColor=white"></a>
</p>

## The system

Thomas' Hub has three repositories:

| Repository | What it contains |
| --- | --- |
| [thomas-registry](https://github.com/Thomas-Hoang-04/thomas-registry) | Documentation, release workflow, and both projects as submodules |
| [thomas-registry-be](https://github.com/Thomas-Hoang-04/thomas-registry-be) | The API, which runs as the `hub-api` service |
| **thomas-registry-web** (this repo) | The web UI, which runs as the `hub-web` service |

## Screens

These screens show sample data.

**The tags of a repository,** with their platforms, sizes, and security results:

![The Tags page of a repository, with one row for each tag](https://raw.githubusercontent.com/Thomas-Hoang-04/thomas-registry/main/docs/images/tags.webp)

**The security issues of an image,** with the version that fixes each one:

![The security issues of an image, with one issue open](https://raw.githubusercontent.com/Thomas-Hoang-04/thomas-registry/main/docs/images/security.webp)

**The Overview page on a phone,** in Vietnamese and dark mode:

<img alt="The Overview page on a phone, in Vietnamese and dark mode" src="https://raw.githubusercontent.com/Thomas-Hoang-04/thomas-registry/main/docs/images/phone.webp" width="300">

## Run it with sample data

You need Git and Node.js 24.

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Thomas-Hoang-04/thomas-registry-web.git
   cd thomas-registry-web
   corepack enable
   yarn install
   ```

2. Start the development server:

   ```bash
   yarn dev
   ```

3. Open <http://localhost:3000>. Sign in with any username and the password `right`.

Some usernames show a different state of the hub:

| Username | What you see |
| --- | --- |
| `minh` | The hub as a member, without the admin pages |
| `empty` | A registry with no repositories |
| `offline` | The hub when the registry is down |

Most other usernames, such as `thomas`, sign you in as an admin.

## Commands

| Command | What it does |
| --- | --- |
| `yarn lint` | Checks the code style with Biome |
| `yarn test` | Runs the unit tests |
| `yarn build` | Builds the app for production |
| `yarn acceptance` | Runs the browser tests in Google Chrome, on the sample data |

One unit test reads the `contract/` folder of the parent repository. To run it, clone [thomas-registry](https://github.com/Thomas-Hoang-04/thomas-registry) with its submodules, and use the `hub-web/` folder.

## How it is built

- **Features:** each part of the hub has its own folder in `src/features/`, with its API calls, queries, and components.
- **Data:** TanStack Query loads and caches all data from the API.
- **Components:** the UI uses shadcn/ui on Base UI. Every color comes from a token in `globals.css`.
- **Settings:** the app has none. It calls the API at `/api` on its own address, and the reverse proxy sends those calls to `hub-api`.
- **Security:** `proxy.ts` sends a content security policy with a new nonce for each page. Only scripts with that nonce can run.

## Project structure

```text
src/
├── app/         # routes and layouts
├── components/  # shared components and the page frame
├── features/    # one folder for each part of the hub
├── hooks/       # shared hooks
├── i18n/        # language routes
├── lib/         # API client, formats, and helpers
├── messages/    # all text in English and Vietnamese
├── mocks/       # sample data and the API calls it answers
├── store/       # UI state
├── types/       # API types
└── proxy.ts     # language, sign-in, and the security policy
tests/
└── acceptance/  # browser tests
```

---

_**Created by Minh Hai Hoang. December 2026**_
