type Month = `0${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | `1${0 | 1 | 2}`;
type MonthDate = `${number}-${Month}`;

type Contact = {
  readonly label: string;
  readonly text: string;
  readonly url: string;
};

type Job = {
  readonly company: string;
  readonly url: string;
  readonly role: string;
  readonly startDate: MonthDate;
  readonly endDate?: MonthDate;
  readonly highlights: string;
  readonly stack: readonly string[];
  readonly patterns?: readonly string[];
};

type Talk = {
  readonly title: string;
  readonly url?: string;
  readonly description: string;
};

type Language = {
  readonly name: string;
  readonly proficiency: string;
};

export type Resume = {
  readonly name: string;
  readonly headline: string;
  readonly intro: string;
  readonly contacts: readonly Contact[];
  readonly ai: string;
  readonly experience: readonly Job[];
  readonly talks: readonly Talk[];
  readonly languages: readonly Language[];
};

export const resume = {
  name: "Szymon Jaworski",
  headline: "Software Engineer",
  intro:
    "I direct AI agents to write the code, while I own the design, review changes, and decide what gets merged. I create unit, integration, and E2E tests and aim for near-complete code coverage. I enforce coding best practices with automated tools such as TypeScript, ESLint, Prettier, and Stylelint, and pre-commit hooks run these checks so agents commit only high-quality code. The CI/CD pipelines I maintain ensure that the changes we merge are safe for production.",
  contacts: [
    { label: "GitHub", text: "Ofadiman", url: "https://github.com/ofadiman" },
    {
      label: "LinkedIn",
      text: "Szymon Jaworski",
      url: "https://www.linkedin.com/in/szymon-jaworski-674112205/",
    },
  ],
  ai: `- I maintain an \`AGENTS.md\` that routes agents to the project documentation written for them, so they load only what a task needs and use less context.
- I maintain a set of custom skills that automate the tasks we repeat in the project.
- I maintain a Docker Compose environment that runs the whole stack locally, with instructions for using it, so agents can test their work on a real, live system.
- I use git worktrees to run agents on several tasks at a time.`,
  experience: [
    {
      company: "Splunk",
      url: "https://www.linkedin.com/company/splunk/",
      role: "Software Engineer",
      startDate: "2023-11",
      highlights: `- Frontend tech lead for Agent Management in Splunk Enterprise since January 2026. I set the technical direction, scope work for other engineers, partner with product management, design, and product security, and handle customer issues that cross the UI and the backend.
- Review code from engineers at every level, from interns to senior engineers, and guide interns and junior engineers through building features.
- Built the UI for remote configuration of OpenTelemetry Collectors with configuration sets, shipped in Splunk Enterprise 10.6, and co-authored its design.
- Built the app content previewer in Splunk Enterprise 10.4 end to end: the design, the Go API, the React UI, integration tests, and the security review. Administrators browse deployment app files in the browser instead of logging in to the server. It was the team's first feature built almost entirely by AI agents.
- Built the server class configuration viewer in Splunk Enterprise 10.4, both the Go endpoints and the UI. It shows the merged \`serverclass.conf\` settings that btool resolves, without SSH access to the host.
- Built the frontend of the effective configuration view on the agent details page, which shows the merged btool output of an agent's configuration files such as \`inputs.conf\` and \`outputs.conf\`. I virtualized its list so it stays fast for configurations thousands of lines long.
- Built the new server class wizard, which replaced separate flows for creating a server class, assigning apps, and assigning agents with one guided flow that previews the result.
- One of the main frontend engineers on the React and TypeScript rewrite of the legacy deployment server UI, shipped as Agent Management in Splunk Enterprise 9.4. I built the agents table, the applications pages, data fetching, and type-safe routing, and wrote the initial OpenAPI specification for the new Go backend.
- Drove the removal of the legacy UI in Splunk Enterprise 10.1 across three codebases, and recreated its test scenarios in the Cypress E2E suite.`,
      stack: [
        "React",
        "TypeScript",
        "TanStack Query",
        "Zod",
        "Splunk UI",
        "Storybook",
        "Cypress",
        "Go",
        "OpenAPI",
        "Docker",
        "Claude Code",
        "Codex",
      ],
    },
    {
      company: "TVN Warner Bros. Discovery",
      url: "https://www.linkedin.com/company/166545/",
      role: "Software Engineer",
      startDate: "2022-12",
      endDate: "2023-10",
      highlights: `- Moved a Next.js application to a custom server-side rendering framework built on Fastify and React. Together with the team, I migrated the home and article pages of TVN's core news services, including TVN24, Uwaga!, Dzień Dobry TVN, and TVN Style, and built the React components those pages render.
- Built the integration with the ad service that serves revenue-generating ads on those pages: code that builds site maps from article parameters, sends them to the ad service so it knows where to place ads, and renders the ads on the page.
- Migrated the CI/CD of the React component library from Jenkins to GitHub Actions, which sped up builds and cut pipeline maintenance.
- Implemented user-interaction analytics for server-side rendered React applications with Google Tag Manager and Google Analytics 4.
- Added OpenTelemetry distributed tracing to Go applications built on Gin and Node.js applications built on Fastify, to help find performance bottlenecks.`,
      stack: [
        "React",
        "Node.js",
        "Fastify",
        "Go",
        "Gin",
        "OpenTelemetry",
        "GitHub Actions",
        "Jenkins",
        "Google Tag Manager",
        "Google Analytics 4",
      ],
    },
    {
      company: "NeuroSYS",
      url: "https://www.linkedin.com/company/1064681/",
      role: "Software Engineer",
      startDate: "2022-03",
      endDate: "2022-11",
      highlights: `- Built a booking service for reserving and renting spaces, one of the core backend services of a SaaS platform that controls access to IoT devices.
- Built a virtual key service for issuing permission-based access keys to IoT devices such as smart doors.`,
      stack: ["TypeScript", "Node.js", "Nest.js", "PostgreSQL"],
      patterns: ["DDD", "CQRS", "Event Sourcing"],
    },
    {
      company: "Netguru",
      url: "https://www.linkedin.com/company/2488424/",
      role: "Software Engineer",
      startDate: "2021-04",
      endDate: "2022-02",
      highlights: `- Built the backend of a payment processing microservice with a direct SEPA integration.
- Built a REST API with admin features for creating fundraising campaigns for non-governmental organizations.
- Built an internal Slack chatbot that automates employees' everyday tasks.
- Provisioned AWS infrastructure with Terraform, including S3 buckets and Cognito user pools.`,
      stack: [
        "TypeScript",
        "Node.js",
        "Koa.js",
        "Nest.js",
        "GraphQL",
        "Serverless Framework",
        "PostgreSQL",
        "MongoDB",
      ],
      patterns: ["DDD", "CQRS", "Event Sourcing"],
    },
    {
      company: "Rumblefish",
      url: "https://www.linkedin.com/company/18421191/",
      role: "Junior Software Engineer",
      startDate: "2020-07",
      endDate: "2021-03",
      highlights: `- Built the mobile app of a SaaS CRM system on top of its existing platform.
- Built an admin panel for managing all of the application's resources, with charts for data visualization.`,
      stack: [
        "React",
        "React Native",
        "Redux",
        "Redux Toolkit",
        "TypeScript",
        "Node.js",
        "Nest.js",
        "PostgreSQL",
        "AWS",
      ],
    },
  ],
  talks: [
    {
      title: "JavaScript Code Generators",
      url: "https://github.com/Ofadiman/code-generation-tools-comparison",
      description:
        "a comparison of code generation tools in the JavaScript and TypeScript ecosystem.",
    },
    {
      title: "Functional Programming in TypeScript",
      url: "https://docs.google.com/presentation/d/1M2KLkeMSEQOIgr579c9B52ZExHKjTMCOm60wnpg4AWY/edit#slide=id.p",
      description:
        "pure functions and side effects, immutability, currying, and function composition in TypeScript with Ramda and Immutable.js, and the trade-offs of the style.",
    },
    {
      title: "APIs for Non-Technical People",
      description:
        "how HTTP APIs work for project managers and manual testers, covering methods, URLs, and query parameters in Postman against a demo API I built for the talk.",
    },
  ],
  languages: [
    { name: "Polish", proficiency: "native" },
    {
      name: "English",
      proficiency:
        "full professional proficiency, with clients from France, Norway, and the USA",
    },
  ],
} as const satisfies Resume;
