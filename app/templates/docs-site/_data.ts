export const TEMPLATE_BASE = "/templates/docs-site";

export function docHref(slug: DocSlug) {
  return `${TEMPLATE_BASE}/docs/${slug}`;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DocSlug =
  | "introduction"
  | "installation"
  | "quick-start"
  | "configuration"
  | "authentication"
  | "data-types"
  | "api-reference"
  | "graphql"
  | "webhooks"
  | "examples"
  | "advanced-patterns"
  | "migration-guide";

export interface NavItem {
  label: string;
  slug: DocSlug;
}

export interface NavSection {
  title: string;
  sectionId: string;
  items: NavItem[];
}

export interface TocEntry {
  id: string;
  label: string;
}

export type DocBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "callout"; title: string; text: string }
  | { type: "checklist"; items: string[] }
  | { type: "bullets"; items: Array<{ term: string; text: string }> }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "endpoints"; items: Array<{ method: string; path: string; description: string }> }
  | { type: "cards"; items: Array<{ title: string; description: string; href: string }> };

export interface DocSection {
  id: string;
  heading: string;
  level?: 2 | 3;
  blocks: DocBlock[];
}

export interface DocPage {
  slug: DocSlug;
  title: string;
  description: string;
  section: string;
  toc: TocEntry[];
  sections: DocSection[];
}

// ---------------------------------------------------------------------------
// Sidebar data
// ---------------------------------------------------------------------------

export const SIDEBAR_SECTIONS: NavSection[] = [
  {
    title: "Getting Started",
    sectionId: "getting-started",
    items: [
      { label: "Introduction", slug: "introduction" },
      { label: "Installation", slug: "installation" },
      { label: "Quick Start", slug: "quick-start" },
    ],
  },
  {
    title: "Core Concepts",
    sectionId: "core-concepts",
    items: [
      { label: "Configuration", slug: "configuration" },
      { label: "Authentication", slug: "authentication" },
      { label: "Data Types", slug: "data-types" },
    ],
  },
  {
    title: "API Reference",
    sectionId: "api-reference",
    items: [
      { label: "REST API", slug: "api-reference" },
      { label: "GraphQL", slug: "graphql" },
      { label: "Webhooks", slug: "webhooks" },
    ],
  },
  {
    title: "Examples",
    sectionId: "examples",
    items: [
      { label: "Basic Usage", slug: "examples" },
      { label: "Advanced Patterns", slug: "advanced-patterns" },
      { label: "Migration Guide", slug: "migration-guide" },
    ],
  },
];

export const DOC_ORDER: DocSlug[] = SIDEBAR_SECTIONS.flatMap((section) =>
  section.items.map((item) => item.slug),
);

// ---------------------------------------------------------------------------
// Version info
// ---------------------------------------------------------------------------

export const VERSIONS = ["v3.0", "v2.0", "v1.0"] as const;

export const VERSION_BADGE: Record<string, string> = {
  "v3.0": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "v2.0": "bg-amber-50 text-amber-700 border-amber-200",
  "v1.0": "bg-gray-100 text-gray-600 border-gray-200",
};

// ---------------------------------------------------------------------------
// Documentation pages
// ---------------------------------------------------------------------------

export const DOCS: Record<DocSlug, DocPage> = {
  introduction: {
    slug: "introduction",
    title: "Introduction",
    description: "Welcome to DocKit — a modern framework for building fast, scalable web applications.",
    section: "Getting Started",
    toc: [
      { id: "overview", label: "Overview" },
      { id: "features", label: "Features" },
      { id: "requirements", label: "Requirements" },
      { id: "getting-help", label: "Getting Help" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit is a batteries-included web framework designed with developer experience at the forefront. It provides a set of strong conventions, type-safe utilities, and composable primitives that let you ship production-ready applications without the usual configuration overhead.",
          },
          {
            type: "callout",
            title: "Note:",
            text: "This is an interactive template demo. In a real docs site, content would be sourced from MDX files or a headless CMS.",
          },
        ],
      },
      {
        id: "features",
        heading: "Features",
        blocks: [
          {
            type: "bullets",
            items: [
              { term: "File-based Routing", text: "Automatic route generation from your file structure — no manual registration." },
              { term: "Server-side Rendering", text: "Built-in SSR and streaming with React Suspense out of the box." },
              { term: "TypeScript Native", text: "First-class TypeScript with zero-config inference and strict checks." },
              { term: "Edge Ready", text: "Deploy to the edge runtime with zero cold-start overhead." },
              { term: "Plugin Ecosystem", text: "Extend DocKit with a growing library of first-party and community plugins." },
            ],
          },
        ],
      },
      {
        id: "requirements",
        heading: "Requirements",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit requires Node.js 18 or later. Run the command below to scaffold a new project:",
          },
          {
            type: "code",
            language: "Terminal",
            code: `npx create-dockit@latest my-app\ncd my-app\nnpm run dev`,
          },
          {
            type: "paragraph",
            text: "Your dev server will be available at `http://localhost:3000`.",
          },
        ],
      },
      {
        id: "getting-help",
        heading: "Getting Help",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "GitHub Discussions",
                description: "Ask questions and get answers from the community.",
                href: docHref("examples"),
              },
              {
                title: "Discord Server",
                description: "Chat with other developers in real-time.",
                href: docHref("quick-start"),
              },
              {
                title: "Stack Overflow",
                description: "Search or post tagged questions for async support.",
                href: docHref("api-reference"),
              },
              {
                title: "Office Hours",
                description: "Weekly live sessions with the core team.",
                href: `${TEMPLATE_BASE}/changelog`,
              },
            ],
          },
        ],
      },
    ],
  },

  installation: {
    slug: "installation",
    title: "Installation",
    description: "Get DocKit installed and running in your project in under two minutes.",
    section: "Getting Started",
    toc: [
      { id: "prerequisites", label: "Prerequisites" },
      { id: "package-manager", label: "Package Manager" },
      { id: "manual-setup", label: "Manual Setup" },
      { id: "verify", label: "Verify Installation" },
    ],
    sections: [
      {
        id: "prerequisites",
        heading: "Prerequisites",
        blocks: [
          {
            type: "paragraph",
            text: "Before installing DocKit, make sure your environment meets the following requirements:",
          },
          {
            type: "checklist",
            items: ["Node.js >= 18.0.0", "npm >= 9 or pnpm >= 8 or bun >= 1.0", "Git (for version control)"],
          },
        ],
      },
      {
        id: "package-manager",
        heading: "Package Manager",
        blocks: [
          { type: "paragraph", text: "Install DocKit using your preferred package manager:" },
          { type: "code", language: "npm", code: `npm install dockit` },
          { type: "code", language: "pnpm", code: `pnpm add dockit` },
          { type: "code", language: "bun", code: `bun add dockit` },
        ],
      },
      {
        id: "manual-setup",
        heading: "Manual Setup",
        blocks: [
          {
            type: "paragraph",
            text: "For projects that need full control, set up DocKit manually by adding it to an existing app:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `// dockit.config.ts\nimport { defineConfig } from "dockit";\n\nexport default defineConfig({\n  root: "./src",\n  output: "./dist",\n  plugins: [],\n});`,
          },
        ],
      },
      {
        id: "verify",
        heading: "Verify Installation",
        blocks: [
          {
            type: "paragraph",
            text: "Confirm everything is working by running the CLI version check:",
          },
          {
            type: "code",
            language: "Terminal",
            code: `npx dockit --version\n# dockit v3.0.0`,
          },
        ],
      },
    ],
  },

  "quick-start": {
    slug: "quick-start",
    title: "Quick Start",
    description: "Build your first DocKit application from scratch.",
    section: "Getting Started",
    toc: [
      { id: "scaffold", label: "Scaffold Project" },
      { id: "structure", label: "Project Structure" },
      { id: "first-page", label: "Your First Page" },
      { id: "deploy", label: "Deploy" },
    ],
    sections: [
      {
        id: "scaffold",
        heading: "Scaffold Project",
        blocks: [
          {
            type: "paragraph",
            text: "Create a new project with the official starter. The scaffolder asks for a package manager and an optional test runner, then writes a working application for you.",
          },
          {
            type: "code",
            language: "Terminal",
            code: `npx create-dockit@latest my-app\ncd my-app\npnpm install`,
          },
          {
            type: "paragraph",
            text: "The starter already includes routing, TypeScript, and a development server, so there is nothing to wire together before you write your first page.",
          },
        ],
      },
      {
        id: "structure",
        heading: "Project Structure",
        blocks: [
          {
            type: "paragraph",
            text: "Every DocKit project follows the same layout so tooling can find your files without extra configuration.",
          },
          {
            type: "code",
            language: "Text",
            code: `my-app/\n  dockit.config.ts\n  package.json\n  src/\n    pages/\n      index.tsx\n      about.tsx\n    components/\n      layout.tsx`,
          },
          {
            type: "paragraph",
            text: "Files inside `src/pages` become routes automatically. Adding `about.tsx` exposes `/about` with no registration step.",
          },
        ],
      },
      {
        id: "first-page",
        heading: "Your First Page",
        blocks: [
          {
            type: "paragraph",
            text: "A page is a default-exported React component. DocKit renders the document shell, so you only describe the content.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `export default function AboutPage() {\n  return (\n    <main>\n      <h1>About</h1>\n      <p>This page lives at /about.</p>\n    </main>\n  );\n}`,
          },
          {
            type: "paragraph",
            text: "Run `pnpm dev` and open `http://localhost:3000/about` to see the page.",
          },
        ],
      },
      {
        id: "deploy",
        heading: "Deploy",
        blocks: [
          {
            type: "paragraph",
            text: "Build the production bundle, then send it to DocKit Cloud or any Node server.",
          },
          {
            type: "code",
            language: "Terminal",
            code: `pnpm build\npnpm dockit deploy --prod`,
          },
          {
            type: "paragraph",
            text: "Deploys are immutable. Every build receives its own URL, and promoting a build swaps traffic atomically.",
          },
        ],
      },
    ],
  },

  configuration: {
    slug: "configuration",
    title: "Configuration",
    description: "Understand and customize every aspect of your DocKit application.",
    section: "Core Concepts",
    toc: [
      { id: "config-file", label: "Config File" },
      { id: "options-table", label: "Options Reference" },
      { id: "env-vars", label: "Environment Variables" },
      { id: "advanced", label: "Advanced" },
    ],
    sections: [
      {
        id: "config-file",
        heading: "Config File",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit uses a `dockit.config.ts` file at the project root. TypeScript is fully supported for editor IntelliSense.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { defineConfig } from "dockit";\n\nexport default defineConfig({\n  root: "./src",\n  output: "./dist",\n  port: 3000,\n  logLevel: "info",\n  plugins: [],\n});`,
          },
        ],
      },
      {
        id: "options-table",
        heading: "Options Reference",
        blocks: [
          {
            type: "table",
            headers: ["Option", "Type", "Default", "Description"],
            rows: [
              ["root", "string", '"./src"', "Source directory for your application."],
              ["output", "string", '"./dist"', "Output directory for the production build."],
              ["port", "number", "3000", "Port the dev server listens on."],
              ["logLevel", "string", '"info"', "Verbosity of log output (debug | info | warn | error)."],
              ["plugins", "Plugin[]", "[]", "Array of DocKit plugins to activate."],
              ["strict", "boolean", "true", "Enable strict TypeScript checks across the project."],
            ],
          },
        ],
      },
      {
        id: "env-vars",
        heading: "Environment Variables",
        blocks: [
          {
            type: "paragraph",
            text: "Prefix public variables with `DOCKIT_PUBLIC_`. All other variables remain server-only.",
          },
          {
            type: "code",
            language: ".env",
            code: `DOCKIT_PUBLIC_APP_NAME=MyApp\nDOCKIT_PUBLIC_API_URL=https://api.example.com\nDATABASE_URL=postgresql://user:pass@localhost/db\nSECRET_KEY=super-secret-value`,
          },
        ],
      },
      {
        id: "advanced",
        heading: "Advanced Configuration",
        level: 3,
        blocks: [
          {
            type: "paragraph",
            text: "For monorepo setups, use the `extends` key to inherit from a base config:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `export default defineConfig({\n  extends: "../../dockit.base.ts",\n  port: 4000,\n});`,
          },
        ],
      },
    ],
  },

  authentication: {
    slug: "authentication",
    title: "Authentication",
    description: "Add secure authentication to your application using DocKit Auth.",
    section: "Core Concepts",
    toc: [
      { id: "overview", label: "Overview" },
      { id: "providers", label: "Providers" },
      { id: "session", label: "Session Management" },
      { id: "guards", label: "Route Guards" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit Auth handles sign-in, sessions, and access control with a single configuration object. It works with managed providers or with your own identity service.",
          },
          {
            type: "callout",
            title: "Note:",
            text: "Authentication is optional. Projects that do not need accounts can leave the auth key out of the config file entirely.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { defineAuth } from "dockit/auth";\n\nexport const auth = defineAuth({\n  providers: ["email", "github"],\n  session: { maxAge: 60 * 60 * 24 * 30 },\n});`,
          },
        ],
      },
      {
        id: "providers",
        heading: "Providers",
        blocks: [
          {
            type: "paragraph",
            text: "Enable any combination of built-in providers. Each provider receives only the credentials it needs, and unused providers stay disabled.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { defineAuth, email, github } from "dockit/auth";\n\nexport const auth = defineAuth({\n  providers: [\n    email({ from: "no-reply@example.com" }),\n    github({ clientId: "github-client-id", clientSecret: "your-github-client-secret" }),\n  ],\n});`,
          },
        ],
      },
      {
        id: "session",
        heading: "Session Management",
        blocks: [
          {
            type: "paragraph",
            text: "Sessions are signed cookies by default. Read them on the server with `getSession`, or subscribe to changes in a component with `useSession`.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { getSession, useSession } from "dockit/auth";\n\nconst session = await getSession();\n\nexport function AccountBadge() {\n  const { user } = useSession();\n  return <span>{user.email}</span>;\n}`,
          },
        ],
      },
      {
        id: "guards",
        heading: "Route Guards",
        blocks: [
          {
            type: "paragraph",
            text: "Route guards run before a page renders. Return a redirect to send signed-out visitors somewhere useful instead of rendering an empty shell.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { defineGuard, redirect } from "dockit/auth";\n\nexport const guard = defineGuard(({ session }) => {\n  if (!session) return redirect("/login");\n});`,
          },
        ],
      },
    ],
  },

  "data-types": {
    slug: "data-types",
    title: "Data Types",
    description: "Type-safe primitives and utilities shipped with DocKit.",
    section: "Core Concepts",
    toc: [
      { id: "primitives", label: "Primitives" },
      { id: "generics", label: "Generics" },
      { id: "utilities", label: "Utility Types" },
    ],
    sections: [
      {
        id: "primitives",
        heading: "Primitives",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit exports branded primitives for values that need more than a plain TypeScript type. Each primitive validates its value once at the boundary.",
          },
          {
            type: "table",
            headers: ["Type", "Represents", "Example"],
            rows: [
              ["`Id`", "A branded string identifier", "`Id<'project'>`"],
              ["`Timestamp`", "An ISO 8601 string validated at runtime", "`Timestamp<'utc'>`"],
              ["`Money`", "An integer amount paired with a currency", "`Money<'USD'>`"],
              ["`Json`", "A serializable value of unknown shape", "`Json<Config>`"],
            ],
          },
        ],
      },
      {
        id: "generics",
        heading: "Generics",
        blocks: [
          {
            type: "paragraph",
            text: "Generic helpers keep the same shape on the client and on the server, so a request that compiles locally behaves the same at the edge.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `interface Result<T> {\n  data: T | null;\n  error: Error | null;\n}\n\nconst result: Result<Project[]> = await listProjects();`,
          },
        ],
      },
      {
        id: "utilities",
        heading: "Utility Types",
        blocks: [
          {
            type: "paragraph",
            text: "Utility types compose with the primitives above and with your own domain models.",
          },
          {
            type: "bullets",
            items: [
              { term: "Awaited<T>", text: "Unwraps a promise type, including nested proxies returned by server functions." },
              { term: "Partial<T>", text: "Marks every field optional, which matches how patch endpoints accept input." },
              { term: "Readonly<T>", text: "Prevents accidental mutation of records that are shared across requests." },
            ],
          },
        ],
      },
    ],
  },

  "api-reference": {
    slug: "api-reference",
    title: "REST API",
    description: "Complete reference for the DocKit REST API endpoints.",
    section: "API Reference",
    toc: [
      { id: "base-url", label: "Base URL" },
      { id: "authentication", label: "Authentication" },
      { id: "endpoints", label: "Endpoints" },
      { id: "errors", label: "Error Codes" },
    ],
    sections: [
      {
        id: "base-url",
        heading: "Base URL",
        blocks: [
          { type: "paragraph", text: "All API requests are made to the following base URL:" },
          { type: "code", language: "HTTP", code: `https://api.dockit.dev/v3` },
        ],
      },
      {
        id: "authentication",
        heading: "Authentication",
        blocks: [
          {
            type: "paragraph",
            text: "Authenticate by passing your API key in the `Authorization` header:",
          },
          {
            type: "code",
            language: "HTTP",
            code: `GET /v3/projects HTTP/1.1\nHost: api.dockit.dev\nAuthorization: Bearer dk_live_xxxxxxxxxxxx\nContent-Type: application/json`,
          },
        ],
      },
      {
        id: "endpoints",
        heading: "Endpoints",
        blocks: [
          {
            type: "endpoints",
            items: [
              { method: "GET", path: "/projects", description: "List all projects in the authenticated account." },
              { method: "POST", path: "/projects", description: "Create a new project." },
              { method: "GET", path: "/projects/:id", description: "Retrieve a single project by ID." },
              { method: "PATCH", path: "/projects/:id", description: "Update project metadata." },
              { method: "DELETE", path: "/projects/:id", description: "Permanently delete a project." },
            ],
          },
        ],
      },
      {
        id: "errors",
        heading: "Error Codes",
        blocks: [
          {
            type: "table",
            headers: ["Code", "Status", "Meaning"],
            rows: [
              ["400", "Bad Request", "Invalid request body or missing required fields."],
              ["401", "Unauthorized", "Missing or invalid API key."],
              ["403", "Forbidden", "Authenticated user lacks permission."],
              ["404", "Not Found", "Resource does not exist."],
              ["429", "Too Many Requests", "Rate limit exceeded. Retry after the indicated delay."],
              ["500", "Server Error", "Unexpected error on our side."],
            ],
          },
        ],
      },
    ],
  },

  graphql: {
    slug: "graphql",
    title: "GraphQL",
    description: "Use the DocKit GraphQL API for flexible, efficient data fetching.",
    section: "API Reference",
    toc: [
      { id: "schema", label: "Schema" },
      { id: "queries", label: "Queries" },
      { id: "mutations", label: "Mutations" },
      { id: "subscriptions", label: "Subscriptions" },
    ],
    sections: [
      {
        id: "schema",
        heading: "Schema",
        blocks: [
          {
            type: "paragraph",
            text: "The GraphQL endpoint exposes the same resources as the REST API. Fetch the schema with a standard introspection query, or import the generated types from `dockit/graphql`.",
          },
          {
            type: "code",
            language: "GraphQL",
            code: `query Schema {\n  __schema {\n    types {\n      name\n      kind\n    }\n  }\n}`,
          },
        ],
      },
      {
        id: "queries",
        heading: "Queries",
        blocks: [
          {
            type: "paragraph",
            text: "Request only the fields a view needs. Nested selections resolve in a single round trip.",
          },
          {
            type: "code",
            language: "GraphQL",
            code: `query Project($id: ID!) {\n  project(id: $id) {\n    id\n    name\n    status\n    updatedAt\n  }\n}`,
          },
        ],
      },
      {
        id: "mutations",
        heading: "Mutations",
        blocks: [
          {
            type: "paragraph",
            text: "Mutations accept an input object and return the affected record. Validation errors arrive in the `errors` array with a field path.",
          },
          {
            type: "code",
            language: "GraphQL",
            code: `mutation CreateProject($input: ProjectInput!) {\n  createProject(input: $input) {\n    id\n    name\n  }\n}`,
          },
        ],
      },
      {
        id: "subscriptions",
        heading: "Subscriptions",
        blocks: [
          {
            type: "paragraph",
            text: "Subscriptions stream changes over a WebSocket connection. The client reconnects automatically and replays missed events from the last cursor.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { useSubscription } from "dockit/graphql";\n\nconst stream = useSubscription(PROJECT_UPDATED, {\n  variables: { id: project.id },\n});`,
          },
        ],
      },
    ],
  },

  webhooks: {
    slug: "webhooks",
    title: "Webhooks",
    description: "Receive real-time event notifications from DocKit via webhooks.",
    section: "API Reference",
    toc: [
      { id: "setup", label: "Setup" },
      { id: "events", label: "Event Types" },
      { id: "payloads", label: "Payload Format" },
      { id: "security", label: "Security" },
    ],
    sections: [
      {
        id: "setup",
        heading: "Setup",
        blocks: [
          {
            type: "paragraph",
            text: "Register an endpoint in the dashboard, then handle the request like any other route. DocKit retries failed deliveries for up to 24 hours with exponential backoff.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { verifyWebhook } from "dockit/webhooks";\n\nexport async function POST(request: Request) {\n  const event = await verifyWebhook(request);\n  if (event.type === "project.created") {\n    await syncProject(event.data);\n  }\n  return new Response(null, { status: 204 });\n}`,
          },
        ],
      },
      {
        id: "events",
        heading: "Event Types",
        blocks: [
          {
            type: "table",
            headers: ["Event", "Fires when"],
            rows: [
              ["project.created", "A project is created in the account."],
              ["project.updated", "Project metadata or settings change."],
              ["project.deleted", "A project is permanently removed."],
              ["build.completed", "A production build finishes, successfully or not."],
              ["member.invited", "A teammate is invited to the workspace."],
            ],
          },
        ],
      },
      {
        id: "payloads",
        heading: "Payload Format",
        blocks: [
          {
            type: "paragraph",
            text: "Every payload is JSON with a stable envelope. The data object contains the resource that changed.",
          },
          {
            type: "code",
            language: "JSON",
            code: `{\n  "id": "evt_8f2a",\n  "type": "project.updated",\n  "createdAt": "2025-04-12T09:14:00Z",\n  "data": {\n    "projectId": "prj_102",\n    "status": "active"\n  }\n}`,
          },
        ],
      },
      {
        id: "security",
        heading: "Security",
        blocks: [
          {
            type: "paragraph",
            text: "Every request includes a `DocKit-Signature` header containing an HMAC of the raw body. Verify it before trusting the payload, and compare digests in constant time.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { createHmac, timingSafeEqual } from "node:crypto";\n\nconst expected = createHmac("sha256", secret).update(body).digest("hex");\nconst received = request.headers.get("dockit-signature") ?? "";\n\nif (!timingSafeEqual(Buffer.from(expected), Buffer.from(received))) {\n  return new Response("Invalid signature", { status: 401 });\n}`,
          },
        ],
      },
    ],
  },

  examples: {
    slug: "examples",
    title: "Basic Usage",
    description: "Practical examples to get you productive with DocKit quickly.",
    section: "Examples",
    toc: [
      { id: "hello-world", label: "Hello World" },
      { id: "fetch-data", label: "Fetching Data" },
      { id: "forms", label: "Handling Forms" },
      { id: "routing", label: "Client Routing" },
    ],
    sections: [
      {
        id: "hello-world",
        heading: "Hello World",
        blocks: [
          {
            type: "paragraph",
            text: "The simplest possible DocKit page — create a file at `src/pages/index.tsx`:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `export default function HomePage() {\n  return (\n    <main>\n      <h1>Hello, DocKit!</h1>\n    </main>\n  );\n}`,
          },
        ],
      },
      {
        id: "fetch-data",
        heading: "Fetching Data",
        blocks: [
          {
            type: "paragraph",
            text: "Use the built-in `useData` hook to fetch server-side data with automatic caching:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { useData } from "dockit";\n\ninterface Project {\n  id: string;\n  name: string;\n  status: "active" | "archived";\n}\n\nexport default function ProjectsPage() {\n  const { data, error, isLoading } = useData<Project[]>("/api/projects");\n\n  if (isLoading) return <p>Loading...</p>;\n  if (error) return <p>Error: {error.message}</p>;\n\n  return (\n    <ul>\n      {data.map((project) => (\n        <li key={project.id}>{project.name}</li>\n      ))}\n    </ul>\n  );\n}`,
          },
        ],
      },
      {
        id: "forms",
        heading: "Handling Forms",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit ships a type-safe form helper that integrates with Zod schemas:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { useForm } from "dockit/forms";\nimport { z } from "zod";\n\nconst schema = z.object({\n  email: z.string().email(),\n  message: z.string().min(10),\n});\n\nexport default function ContactForm() {\n  const form = useForm({ schema });\n\n  return (\n    <form onSubmit={form.handleSubmit((data) => console.log(data))}>\n      <input {...form.register("email")} placeholder="Email" />\n      <textarea {...form.register("message")} placeholder="Message" />\n      <button type="submit">Send</button>\n    </form>\n  );\n}`,
          },
        ],
      },
      {
        id: "routing",
        heading: "Client Routing",
        blocks: [
          {
            type: "paragraph",
            text: "Navigate programmatically with the `useRouter` hook:",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { useRouter } from "dockit";\n\nexport function LoginButton() {\n  const router = useRouter();\n\n  const handleLogin = async () => {\n    await signIn();\n    router.push("/dashboard");\n  };\n\n  return <button onClick={handleLogin}>Sign In</button>;\n}`,
          },
        ],
      },
    ],
  },

  "advanced-patterns": {
    slug: "advanced-patterns",
    title: "Advanced Patterns",
    description: "Production patterns used in large-scale DocKit applications.",
    section: "Examples",
    toc: [
      { id: "middleware", label: "Middleware" },
      { id: "caching", label: "Caching Strategy" },
      { id: "code-splitting", label: "Code Splitting" },
    ],
    sections: [
      {
        id: "middleware",
        heading: "Middleware",
        blocks: [
          {
            type: "paragraph",
            text: "Middleware wraps every request. Keep it small and free of business logic so it stays cheap to run at the edge.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { defineMiddleware } from "dockit";\n\nexport const middleware = defineMiddleware(async (request, next) => {\n  const started = performance.now();\n  const response = await next();\n  response.headers.set("x-response-time", String(Math.round(performance.now() - started)));\n  return response;\n});`,
          },
        ],
      },
      {
        id: "caching",
        heading: "Caching Strategy",
        blocks: [
          {
            type: "paragraph",
            text: "DocKit caches rendered routes and data loaders separately, which lets you cache stable data without pinning the page itself.",
          },
          {
            type: "bullets",
            items: [
              { term: "Static routes", text: "Rendered once at build time and served from the edge cache." },
              { term: "Data loaders", text: "Cached per query key with a revalidate window you control." },
              { term: "Personalized routes", text: "Opt out of caching by reading the session during the request." },
            ],
          },
        ],
      },
      {
        id: "code-splitting",
        heading: "Code Splitting",
        blocks: [
          {
            type: "paragraph",
            text: "Heavy widgets should be loaded on demand. The lazy helper works with any default-exported component and shows a fallback while the chunk downloads.",
          },
          {
            type: "code",
            language: "TypeScript",
            code: `import { lazy } from "dockit";\n\nconst Editor = lazy(() => import("../components/editor"));\n\nexport default function ComposePage() {\n  return <Editor mode="markdown" />;\n}`,
          },
        ],
      },
    ],
  },

  "migration-guide": {
    slug: "migration-guide",
    title: "Migration Guide",
    description: "Step-by-step instructions for upgrading between DocKit versions.",
    section: "Examples",
    toc: [
      { id: "v1-to-v2", label: "v1 to v2" },
      { id: "v2-to-v3", label: "v2 to v3" },
      { id: "breaking-changes", label: "Breaking Changes" },
      { id: "codemods", label: "Codemods" },
    ],
    sections: [
      {
        id: "v1-to-v2",
        heading: "v1 to v2",
        blocks: [
          {
            type: "paragraph",
            text: "Version 2 replaced the central route registry with file-based routing. Delete `routes.ts` and move each entry into `src/pages` using the same path.",
          },
          {
            type: "checklist",
            items: [
              "Move route files from app/routes to src/pages",
              "Replace registerRoute calls with default exports",
              "Rename getServerData to loader",
            ],
          },
        ],
      },
      {
        id: "v2-to-v3",
        heading: "v2 to v3",
        blocks: [
          {
            type: "paragraph",
            text: "Version 3 makes the edge runtime the default and moves configuration into a typed module. Run the codemod first, then review the generated config file.",
          },
          {
            type: "code",
            language: "Terminal",
            code: `npx dockit-codemod v3 ./src\npnpm install\npnpm dev`,
          },
        ],
      },
      {
        id: "breaking-changes",
        heading: "Breaking Changes",
        blocks: [
          {
            type: "table",
            headers: ["Change", "v2", "v3"],
            rows: [
              ["Runtime", "Node only", "Edge by default"],
              ["Config export", "module.exports", "defineConfig"],
              ["Data loading", "getServerData", "loader"],
              ["Session access", "req.session", "getSession()"],
            ],
          },
        ],
      },
      {
        id: "codemods",
        heading: "Codemods",
        blocks: [
          {
            type: "paragraph",
            text: "Every breaking change ships with a codemod. Use `--dry-run` to preview the diff before writing anything to disk.",
          },
          {
            type: "code",
            language: "Terminal",
            code: `npx dockit-codemod v3 ./src --dry-run\nnpx dockit-codemod v3 ./src`,
          },
        ],
      },
    ],
  },
};

export function isDocSlug(slug: string): slug is DocSlug {
  return (DOC_ORDER as string[]).includes(slug);
}

export function getDoc(slug: string): DocPage | undefined {
  return isDocSlug(slug) ? DOCS[slug] : undefined;
}

export function getAdjacentDocs(slug: DocSlug) {
  const index = DOC_ORDER.indexOf(slug);
  return {
    prev: index > 0 ? DOCS[DOC_ORDER[index - 1]] : undefined,
    next: index > -1 && index < DOC_ORDER.length - 1 ? DOCS[DOC_ORDER[index + 1]] : undefined,
  };
}

// ---------------------------------------------------------------------------
// Changelog
// ---------------------------------------------------------------------------

export interface ReleaseGroup {
  label: string;
  items: string[];
}

export interface Release {
  version: string;
  anchor: string;
  date: string;
  summary: string;
  groups: ReleaseGroup[];
}

export const RELEASES: Release[] = [
  {
    version: "v3.0",
    anchor: "v3-0",
    date: "September 18, 2025",
    summary:
      "DocKit 3 makes the edge runtime the default, replaces the route registry with a typed config module, and rewrites the data layer around loaders.",
    groups: [
      {
        label: "Added",
        items: [
          "Edge runtime as the default deployment target",
          "Typed defineConfig helper with full inference",
          "useData hook with request deduplication",
        ],
      },
      {
        label: "Changed",
        items: [
          "Session access now uses getSession() on the server",
          "dockit.config.ts replaces routes.ts",
          "The CLI ships as a single binary",
        ],
      },
      {
        label: "Fixed",
        items: ["Streaming responses no longer buffer on Safari", "Source maps point at the original page file"],
      },
    ],
  },
  {
    version: "v2.0",
    anchor: "v2-0",
    date: "November 6, 2024",
    summary:
      "DocKit 2 introduced file-based routing, a GraphQL endpoint, and the first version of DocKit Auth with email and GitHub providers.",
    groups: [
      {
        label: "Added",
        items: [
          "File-based routing from src/pages",
          "GraphQL endpoint with subscriptions",
          "Auth providers for email and GitHub",
        ],
      },
      {
        label: "Changed",
        items: ["Configuration moved into a single project file", "Webhook delivery retries for 24 hours"],
      },
      {
        label: "Fixed",
        items: ["Hot reload preserved CSS modules on Windows", "Corrected pagination in the projects endpoint"],
      },
    ],
  },
  {
    version: "v1.0",
    anchor: "v1-0",
    date: "October 2, 2023",
    summary:
      "The first public release of DocKit, with the REST API, webhook delivery, and a TypeScript-first project configuration.",
    groups: [
      {
        label: "Added",
        items: ["Initial public release", "REST API and webhook delivery", "TypeScript-first project configuration"],
      },
      {
        label: "Fixed",
        items: ["Stable ordering for paginated project lists"],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Legal pages
// ---------------------------------------------------------------------------

export interface LegalPage {
  title: string;
  description: string;
  updated: string;
  sections: Array<{ heading: string; body: string }>;
}

export const LEGAL_PAGES: Record<"privacy" | "terms", LegalPage> = {
  privacy: {
    title: "Privacy Policy",
    description: "How the DocKit documentation template handles data.",
    updated: "Last updated: September 18, 2025",
    sections: [
      {
        heading: "About this template",
        body: "This is a demonstration site. It does not collect analytics, set marketing cookies, or send data to a backend.",
      },
      {
        heading: "Local state only",
        body: "Search, navigation, and code copying run entirely in the browser. Nothing entered on this page leaves the device.",
      },
      {
        heading: "Contact",
        body: "Questions about a real deployment should go to the team that owns the documentation site, not to this template.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    description: "Terms for using the DocKit documentation template.",
    updated: "Last updated: September 18, 2025",
    sections: [
      {
        heading: "Template license",
        body: "This template is part of StyleKit and may be reused in your own projects. Replace the placeholder product name and copy before publishing.",
      },
      {
        heading: "No warranty",
        body: "The content and code samples are illustrative. They are provided as-is, without a guarantee of correctness or fitness for a particular purpose.",
      },
      {
        heading: "Third-party names",
        body: "DocKit is a fictional product used for the demo. Any resemblance to an existing framework is coincidental.",
      },
    ],
  },
};
