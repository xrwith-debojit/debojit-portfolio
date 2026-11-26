// Shared by the app and the build-time SEO plugin (seo/vite-plugin-seo.js),
// so links in the app always match the generated /projects/<slug>/ pages.

export const projectName = (title) => title.split("|")[0].trim();

export const projectSlug = (title) =>
  projectName(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Hidden (unlock-only) projects get no public page.
export const projectPagePath = (project) =>
  project.hidden ? null : `/projects/${projectSlug(project.title)}/`;
