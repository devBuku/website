import { skillAreasSchema, type SkillArea } from "./schema";

/**
 * Status rule agreed for Phase 2: "using" means the skill appears in a
 * completed project, "learning" means it only appears in planned or
 * in-progress work. Skills with no such evidence stay null and render TBD.
 */
export const skillAreas: SkillArea[] = skillAreasSchema.parse([
  {
    slug: "backends",
    title: "HTTP backends and auth",
    description: "APIs, authentication and request validation.",
    onHome: true,
    skills: [
      { name: "Node.js", status: "using" },
      { name: "Express", status: "using" },
      { name: "Flask", status: "using" },
      { name: "JWT", status: "using" },
      { name: "Zod", status: "using" },
    ],
  },
  {
    slug: "realtime",
    title: "Real-time with WebSockets",
    description: "Live updates over persistent connections.",
    onHome: true,
    skills: [
      { name: "Socket.IO", status: "using" },
      { name: "WebSocket", status: "learning" },
    ],
  },
  {
    slug: "queues",
    title: "Queues and Redis",
    description: "Background work backed by Redis.",
    onHome: true,
    skills: [{ name: "Redis", status: "using" }],
  },
  {
    slug: "databases",
    title: "Databases",
    description: "Relational and document stores, with Prisma as the ORM.",
    onHome: true,
    skills: [
      { name: "PostgreSQL", status: "using" },
      { name: "MongoDB", status: "using" },
      { name: "Prisma", status: "using" },
    ],
  },
  {
    slug: "testing",
    title: "Testing",
    description: "Test tooling is not fixed yet.",
    onHome: true,
    skills: [],
  },
  {
    slug: "deployment",
    title: "Deployment",
    description: "Container builds and reverse proxying.",
    onHome: true,
    skills: [
      { name: "Docker", status: "using" },
      { name: "Nginx", status: "using" },
    ],
  },
  {
    slug: "frontend",
    title: "Frontend",
    description: "Interfaces and client state.",
    onHome: false,
    skills: [
      { name: "React", status: "using" },
      { name: "Next.js", status: "learning" },
      { name: "Tailwind CSS", status: "using" },
      { name: "Vite", status: "using" },
      { name: "Zustand", status: "using" },
      { name: "TanStack Query", status: "using" },
    ],
  },
  {
    slug: "languages",
    title: "Languages and systems",
    description: "Languages used across the project list.",
    onHome: false,
    skills: [
      { name: "TypeScript", status: "using" },
      { name: "Python", status: "using" },
      { name: "C", status: null },
      { name: "SDL2", status: null },
      { name: "POSIX threads", status: null },
    ],
  },
  {
    slug: "media",
    title: "Media and integrations",
    description: "Transcription, translation, voice and file handling.",
    onHome: false,
    skills: [
      { name: "Whisper", status: "using" },
      { name: "Google Translate API", status: "using" },
      { name: "gTTS", status: "using" },
      { name: "pydub", status: "using" },
      { name: "moviepy", status: "using" },
      { name: "Clerk", status: "using" },
      { name: "Multer", status: "using" },
      { name: "ImageKit", status: "using" },
      { name: "Gemini API", status: "using" },
      { name: "Stripe", status: null },
    ],
  },
]);
