import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const SITE_TITLE = "Sahar Arif | Full Stack Developer";
const SITE_DESC =
  "Full-stack engineer — Flutter, React, Python (FastAPI, Django, Flask), Spring Boot. Lahore; remote-friendly.";

function normalizeBase(raw: string | undefined): string {
  const s = (raw ?? "").trim();
  if (!s || s === "/") return "/";
  const withLeading = s.startsWith("/") ? s : `/${s}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const origin = (env.VITE_SITE_ORIGIN ?? "").replace(/\/$/, "");
  const base = normalizeBase(env.VITE_BASE_PATH);

  return {
    base,
    plugins: [
      react(),
      {
        name: "inject-meta-tags",
        transformIndexHtml(html) {
          const ogImage = origin ? `${origin}/og-cover.svg` : "/og-cover.svg";
          const canonical = origin ? `${origin}/` : "/";
          const inject = `
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${SITE_TITLE}" />
    <meta property="og:description" content="${SITE_DESC}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${SITE_TITLE}" />
    <meta name="twitter:description" content="${SITE_DESC}" />
    <meta name="twitter:image" content="${ogImage}" />
`;
          return html.replace("</head>", `${inject}</head>`);
        },
      },
    ],
  };
});
