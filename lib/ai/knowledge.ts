import {
  ABOUT_PILLARS,
  CERTIFICATES,
  EXPERIENCE,
  PROJECTS,
  SERVICES,
  SITE,
  SKILLS,
  STATS,
} from "@/lib/data";

export const SIFAT_AI_KNOWLEDGE = {
  identity: {
    name: SITE.name,
    role: SITE.role,
    country: SITE.country,
    email: SITE.email,
    github: SITE.github,
    linkedin: SITE.linkedin,
    portfolio: "https://sifat-me.vercel.app",
    githubHandle: SITE.githubHandle,
  },

  about: ABOUT_PILLARS,

  skills: SKILLS,

  projects: PROJECTS,

  experience: EXPERIENCE,

  certificates: CERTIFICATES,

  services: SERVICES,

  stats: STATS,

  contact: {
    email: SITE.email,
    github: SITE.github,
    linkedin: SITE.linkedin,
    portfolio: "https://sifat-me.vercel.app",
  },
};

export function getSifatAIContext(): string {
  return JSON.stringify(SIFAT_AI_KNOWLEDGE, null, 2);
}
