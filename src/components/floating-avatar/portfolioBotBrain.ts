import {
  education,
  experience,
  funnyThingsSection,
  profile,
  projects,
  skillGroups,
  testimonials,
} from "../../data/content";

export type BotAnswer = {
  reply: string;
  portfolioRelated: boolean;
};

const GREETINGS = ["hi", "hello", "hey", "yo", "sup", "hola", "good morning", "good evening", "help", "assist"];

const PORTFOLIO_HINTS = [
  "portfolio",
  "sahar",
  "arif",
  "developer",
  "engineer",
  "full stack",
  "fullstack",
  "coding",
  "code",
  "resume",
  "cv",
  "hire",
  "job",
  "recruit",
  "interview",
  "flutter",
  "react",
  "python",
  "fastapi",
  "django",
  "flask",
  "spring",
  "graphql",
  "microservice",
  "backend",
  "frontend",
  "mobile",
  "web",
  "project",
  "experience",
  "skill",
  "stack",
  "tech",
  "education",
  "degree",
  "university",
  "gpa",
  "contact",
  "email",
  "phone",
  "location",
  "lahore",
  "pakistan",
  "devsinc",
  "karbon",
  "gdsc",
  "volunteer",
  "pharma",
  "indrive",
  "golf",
  "hobby",
  "hobbies",
  "sing",
  "singing",
  "song",
  "paint",
  "painting",
  "declutter",
  "organize",
  "ragebait",
  "humor",
  "personality",
  "testimonial",
  "referral",
  "recommend",
];

function norm(s: string) {
  return s.toLowerCase().trim();
}

function containsAny(q: string, list: string[]) {
  return list.some((w) => q.includes(w));
}

export function isPortfolioRelated(question: string): boolean {
  const q = norm(question);
  if (!q) return false;
  if (containsAny(q, GREETINGS)) return true;
  return containsAny(q, PORTFOLIO_HINTS);
}

function skillSummary(): string {
  const lines = skillGroups.map((g) => `${g.title}: ${g.items.slice(0, 8).join(", ")}${g.items.length > 8 ? "…" : ""}`);
  return lines.join("\n\n");
}

function experienceSummary(): string {
  return experience
    .map((e) => `• ${e.role} @ ${e.company} (${e.period})\n  ${e.highlights.slice(0, 2).join(" ")}`)
    .join("\n\n");
}

function projectsSummary(): string {
  return projects
    .map((p) => `• ${p.name} — ${p.tagline}\n  ${p.summary.slice(0, 140)}${p.summary.length > 140 ? "…" : ""}`)
    .join("\n\n");
}

function educationSummary(): string {
  return education
    .map((e) => {
      let s = `• ${e.degree} @ ${e.school} (${e.period})`;
      if (e.detail) s += `\n  ${e.detail}`;
      if (e.courses) s += `\n  Courses: ${e.courses}`;
      return s;
    })
    .join("\n\n");
}

export function answerPortfolioQuestion(raw: string): BotAnswer {
  const q = norm(raw);
  if (!q) {
    return {
      portfolioRelated: true,
      reply: "Type something like “skills”, “projects”, “experience”, or “how do I contact Sahar?” — I’m basically CTRL+F for this portfolio.",
    };
  }

  if (!isPortfolioRelated(q)) {
    return {
      portfolioRelated: false,
      reply:
        "I’m only wired for Sahar’s portfolio tea — skills, projects, jobs, education, contact vibes. Ask me something like “what’s her stack?” or “email?” and we’ll talk.",
    };
  }

  // Contact / hire
  if (containsAny(q, ["email", "mail", "@", "contact", "reach", "hire", "linkedin", "ping", "call", "phone", "whatsapp"])) {
    return {
      portfolioRelated: true,
      reply: `Reach out:\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• Location: ${profile.location}\n\n(Say you found her through the portfolio bot for bonus chaos.)`,
    };
  }

  if (containsAny(q, ["where", "location", "lahore", "pakistan", "live", "based", "city"])) {
    return {
      portfolioRelated: true,
      reply: `She’s based in ${profile.location}.`,
    };
  }

  if (containsAny(q, ["who are you", "who is", "introduce", "bio", "about her", "describe"])) {
    return {
      portfolioRelated: true,
      reply: `${profile.name} — ${profile.title}.\n\n${profile.tagline}`,
    };
  }

  if (containsAny(q, ["skill", "stack", "tech", "technologies", "languages", "framework", "tools", "know"])) {
    return {
      portfolioRelated: true,
      reply: `Skills snapshot:\n\n${skillSummary()}`,
    };
  }

  if (containsAny(q, ["experience", "work", "job", "career", "employed", "company", "role", "devsinc", "karbon", "gdsc", "club"])) {
    return {
      portfolioRelated: true,
      reply: `Experience highlights:\n\n${experienceSummary()}`,
    };
  }

  if (containsAny(q, ["education", "degree", "university", "college", "gpa", "study", "studied", "graduate"])) {
    return {
      portfolioRelated: true,
      reply: `Education:\n\n${educationSummary()}`,
    };
  }

  if (
    containsAny(q, [
      "hobby",
      "hobbies",
      "funny things",
      "for fun",
      "free time",
      "spare time",
      "outside work",
      "sing",
      "singing",
      "song",
      "paint",
      "painting",
      "declutter",
      "decluttering",
      "organize",
      "ragebait",
      "off clock",
      "beyond code",
      "facts about",
      "about sahar",
    ])
  ) {
    const lines = funnyThingsSection.bits.map((b) => `• ${b.title}: ${b.body}`);
    return {
      portfolioRelated: true,
      reply: `${funnyThingsSection.title} — ${funnyThingsSection.description}\n\n${lines.join("\n\n")}`,
    };
  }

  if (
    containsAny(q, [
      "testimonial",
      "testimonials",
      "referral",
      "recommend",
      "quote about",
      "words from",
      "collaborators say",
    ])
  ) {
    const lines = testimonials.map((t) => `• “${t.quote}”\n  — ${t.name}, ${t.role}`);
    return {
      portfolioRelated: true,
      reply: `Collaborator notes:\n\n${lines.join("\n\n")}`,
    };
  }

  if (containsAny(q, ["project", "built", "portfolio piece", "case study", "app ", " shipped"])) {
    const named = projects.find(
      (p) =>
        q.includes(p.id) ||
        q.includes(p.name.toLowerCase()) ||
        (p.name === "InDrive" && q.includes("drive")) ||
        (p.name === "GolfForever" && q.includes("golf")) ||
        (p.name === "Pharmalytics" && q.includes("pharma")) ||
        (p.name === "Volunteer Management System" && (q.includes("volunteer") || q.includes("spring")))
    );
    if (named) {
      return {
        portfolioRelated: true,
        reply: `${named.name} — ${named.tagline}\n\n${named.summary}\n\nStack: ${named.stack.join(", ")}.`,
      };
    }
    return {
      portfolioRelated: true,
      reply: `Projects:\n\n${projectsSummary()}\n\nTip: open “Full case study” on each card for more depth.`,
    };
  }

  if (containsAny(q, ["help", "what can you", "questions", "ask"])) {
    return {
      portfolioRelated: true,
      reply:
        "Try asking:\n• “What’s her tech stack?”\n• “Summarize her experience”\n• “Tell me about InDrive”\n• “Education / GPA?”\n• “Facts about Sahar?” / hobbies\n• “Testimonials?”\n• “How do I contact her?”",
    };
  }

  if (containsAny(q, GREETINGS)) {
    return {
      portfolioRelated: true,
      reply: `Heyyy — I’m the portfolio gremlin for ${profile.name}. Ask about full-stack work, Python backends, Flutter/React, projects, testimonials, fun facts, education, or contact info.`,
    };
  }

  return {
    portfolioRelated: true,
    reply:
      "I didn’t catch a specific topic — try keywords like skills, projects, experience, education, email, or Lahore. Or hit “help” for prompts.",
  };
}
