# Szymon Jaworski | Software Engineer

I lead frontend development for Agent Management in Splunk Enterprise, building with React and TypeScript. I contribute to Go backends and help backend engineers shape OpenAPI contracts for frontend clients. I own the design and code review while delegating repetitive implementation work to coding agents.

## Contact

- GitHub: [Ofadiman](https://github.com/ofadiman)
- LinkedIn: [Szymon Jaworski](https://www.linkedin.com/in/szymon-jaworski-674112205/)

## How I orchestrate agents

- I maintain an `AGENTS.md` so agents load only the project documentation they need for each task.
- I maintain custom skills so agents can run recurring tasks consistently.
- I maintain a Docker Compose environment so agents can verify changes against the live application and share screenshots or videos that demonstrate the results.
- I write unit, integration, and end-to-end tests to catch regressions in individual components, their interactions, and complete user workflows.
- I run Prettier, ESLint, Stylelint, and TypeScript checks to flag formatting, lint, and type issues in agent-generated code.
- I maintain CI/CD pipelines to validate changes before they reach production.
- I use separate Git worktrees so agents can work in parallel while keeping each task's changes isolated.

## My Professional Experience

### [Splunk](https://www.linkedin.com/company/splunk/)

**Software Engineer** | Nov 2023 – present

- Frontend tech lead for Agent Management since January 2026. Set technical direction, scope engineering work, partner with product management, design, and product security, and handle customer issues spanning the UI and backend.
- Built key parts of Agent Management, the React and TypeScript rewrite of the legacy deployment server UI shipped in Splunk Enterprise 9.4. Implemented the agents table, application pages, data fetching, and type-safe routing, and wrote the initial OpenAPI specification for the Go backend.
- Built the app content previewer in Splunk Enterprise 10.4 so administrators can browse deployment app files without logging in to the server. Owned the design, Go API, React UI, integration tests, and security review for the team's first feature implemented almost entirely by AI agents.
- Co-authored the design and built the UI for remotely configuring OpenTelemetry Collectors through configuration sets in Splunk Enterprise 10.6.
- Led the removal of the legacy UI across three codebases in Splunk Enterprise 10.1 and recreated its test scenarios in Cypress.
- Built the Go endpoints and UI for the server class configuration viewer in Splunk Enterprise 10.4. Administrators can inspect the merged `serverclass.conf` settings resolved by `btool` without SSH access.
- Built the UI that shows the effective configuration of an agent, including merged `btool` output for files such as `inputs.conf` and `outputs.conf`. Virtualized the list to keep it responsive with configurations thousands of lines long.
- Combined server class creation, app assignment, and agent assignment into one guided wizard that previews the result.
- Review code from interns through senior engineers and mentor interns and junior engineers as they build features.

Stack: React, TypeScript, TanStack Query, Zod, Splunk UI, Storybook, Cypress, Go, OpenAPI, Docker, Claude Code, Codex.

### [TVN Warner Bros. Discovery](https://www.linkedin.com/company/166545/)

**Software Engineer** | Dec 2022 – Oct 2023

- Helped migrate the home and article pages for TVN24, Uwaga!, Dzień Dobry TVN, and TVN Style from Next.js to custom server-side rendering with Fastify and React. Built the React components for those pages.
- Integrated the service that serves ads on TVN's news pages. Built site maps from article parameters, sent them to the service for ad placement, and rendered the ads.
- Moved the React component library's CI/CD from Jenkins to GitHub Actions, speeding up builds and reducing pipeline maintenance.
- Instrumented server-rendered React applications to track user interactions with Google Tag Manager and Google Analytics 4.
- Added OpenTelemetry distributed tracing to Go (Gin) and Node.js (Fastify) applications to identify performance bottlenecks.

Stack: React, Node.js, Fastify, Go, Gin, OpenTelemetry, GitHub Actions, Jenkins, Google Tag Manager, Google Analytics 4.

### [NeuroSYS](https://www.linkedin.com/company/1064681/)

**Software Engineer** | Mar 2022 – Nov 2022

- Built a core booking service that lets users reserve and rent spaces on a SaaS platform for IoT access.
- Built a service that issues virtual keys for permission-based access to IoT devices such as smart doors.

Stack: TypeScript, Node.js, Nest.js, PostgreSQL. Patterns: DDD, CQRS, Event Sourcing.

### [Netguru](https://www.linkedin.com/company/2488424/)

**Software Engineer** | Apr 2021 – Feb 2022

- Built the backend for a payment processing microservice that integrates directly with SEPA.
- Built a REST API that lets administrators create fundraising campaigns for non-governmental organizations.
- Built an internal Slack chatbot that automates employees' everyday tasks.
- Provisioned AWS infrastructure with Terraform, including S3 buckets and Cognito user pools.

Stack: TypeScript, Node.js, Koa.js, Nest.js, GraphQL, Serverless Framework, PostgreSQL, MongoDB. Patterns: DDD, CQRS, Event Sourcing.

### [Rumblefish](https://www.linkedin.com/company/18421191/)

**Junior Software Engineer** | Jul 2020 – Mar 2021

- Built a React Native mobile app for an existing SaaS CRM platform.
- Built an admin panel for managing CRM resources and visualizing data in charts.

Stack: React, React Native, Redux, Redux Toolkit, TypeScript, Node.js, Nest.js, PostgreSQL, AWS.

## Talks

- [JavaScript Code Generators](https://github.com/Ofadiman/code-generation-tools-comparison): a comparison of code generation tools in the JavaScript and TypeScript ecosystem.
- [Functional Programming in TypeScript](https://docs.google.com/presentation/d/1M2KLkeMSEQOIgr579c9B52ZExHKjTMCOm60wnpg4AWY/edit#slide=id.p): pure functions and side effects, immutability, currying, and function composition in TypeScript with Ramda and Immutable.js, and the trade-offs of the style.
- APIs for Non-Technical People: how HTTP APIs work for project managers and manual testers, covering methods, URLs, and query parameters in Postman against a demo API I built for the talk.

## Languages

- Polish (native)
- English (C1)
