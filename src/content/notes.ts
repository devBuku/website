import { notesPageSchema, type NotesPage } from "./schema";

/**
 * Topics named in PLAN.md Phase 6. They stay listed while they are being
 * written; no article body, summary or publish date is invented.
 */
export const notesPage: NotesPage = notesPageSchema.parse({
  kicker: "Writing",
  title: "Notes",
  note: "Short write-ups on backend work are in progress. Topics stay listed here until they are published.",
  statusLabel: "Writing up soon",
  topics: [
    {
      slug: "nodejs-single-thread",
      title: "How Node.js handles work on a single thread",
      status: "writing-up-soon",
    },
    {
      slug: "concurrency-vs-parallelism",
      title: "Concurrency versus parallelism",
      status: "writing-up-soon",
    },
    {
      slug: "why-a-vps-lists-cores",
      title: "Why a VPS lists cores",
      status: "writing-up-soon",
    },
    {
      slug: "queues-and-redis",
      title: "Queues and Redis",
      status: "writing-up-soon",
    },
    {
      slug: "microservices-trade-offs",
      title: "Microservices trade-offs",
      status: "writing-up-soon",
    },
  ],
});
