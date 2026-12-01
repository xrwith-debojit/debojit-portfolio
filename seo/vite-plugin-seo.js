// Build-time SEO for the portfolio (no runtime cost):
//  - <head>: title, description, canonical, Open Graph / Twitter, icons
//  - JSON-LD: ProfilePage + WebSite + Person (with sameAs)
//  - A static, crawler-readable copy of the page inside #root. React replaces it
//    on mount, so visitors with JavaScript see the normal site.
//  - One static page per public project: /projects/<slug>/
//  - sitemap.xml
// Everything is generated from seo/site.config.js and src/constants/index.js.

import { SITE } from "./site.config.js";
import { myProjects, experiences, mySocials } from "../src/constants/index.js";
import { projectSlug } from "../src/utils/projectPage.js";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const abs = (path) => (path.startsWith("http") ? path : SITE.url + (path.startsWith("/") ? path : "/" + path));

const splitTitle = (t) => {
  const [name, sub] = t.split("|").map((s) => s.trim());
  return { name, sub: sub || "" };
};
const slugOf = (p) => projectSlug(p.title);

// Public projects only (hidden ones stay behind the site's unlock trick)
const projects = myProjects
  .filter((p) => !p.hidden)
  .map((p) => ({ ...p, slug: slugOf(p), ...splitTitle(p.title) }));

const profiles = [
  ...mySocials.map((s) => s.href),
  ...SITE.extraProfiles,
].filter((u, i, a) => u && a.indexOf(u) === i);

const today = new Date().toISOString().slice(0, 10);

/* ------------------------------------------------------------------ JSON-LD */
const personId = `${SITE.url}/#person`;
const websiteId = `${SITE.url}/#website`;

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: `${SITE.url}/`,
      name: SITE.title,
      dateModified: today,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: [`${SITE.name} Portfolio`, ...SITE.alternateNames],
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: SITE.name,
      alternateName: SITE.alternateNames,
      givenName: SITE.name.split(" ")[0],
      familyName: SITE.name.split(" ").slice(1).join(" "),
      url: `${SITE.url}/`,
      image: abs(SITE.image),
      jobTitle: SITE.jobTitle,
      hasOccupation: { "@type": "Occupation", name: SITE.jobTitle },
      worksFor: { "@type": "Organization", name: SITE.worksFor.name, url: SITE.worksFor.url },
      address: { "@type": "PostalAddress", addressCountry: SITE.location.country },
      nationality: { "@type": "Country", name: SITE.location.name },
      email: `mailto:${SITE.email}`,
      knowsAbout: SITE.knowsAbout,
      sameAs: profiles,
    },
  ],
};

const projectJsonLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${SITE.url}/projects/${p.slug}/#work`,
  url: `${SITE.url}/projects/${p.slug}/`,
  name: p.name,
  headline: `${p.name}${p.sub ? " – " + p.sub : ""}`,
  description: p.description,
  image: abs(p.ogImage || p.image),
  keywords: p.tags.map((t) => t.name).join(", "),
  inLanguage: "en",
  author: { "@type": "Person", "@id": personId, name: SITE.name, url: `${SITE.url}/` },
  isPartOf: { "@id": websiteId },
});

/* ------------------------------------------------------------------ <head> */
const headTags = ({ title, description, url, image, type = "profile", jsonLd }) => `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="${esc(SITE.name)}" />
    <meta name="theme-color" content="#030412" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="${esc(SITE.name)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(SITE.name)} – ${esc(SITE.jobTitle)}" />
    <meta property="og:locale" content="en_IN" />
    ${type === "profile" ? `<meta property="profile:first_name" content="${esc(SITE.name.split(" ")[0])}" />
    <meta property="profile:last_name" content="${esc(SITE.name.split(" ").slice(1).join(" "))}" />` : ""}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;

/* ------------------------------------------- crawler-readable copy (in #root) */
const fallbackBody = () => `
      <div id="seo-fallback">
        <style>
          /* Visitors only see this for the instant before the app starts, so it shows
             the loader's empty background (as the live site does); crawlers read the text. */
          #seo-fallback{position:fixed;inset:0;overflow:hidden;background:radial-gradient(ellipse at 50% 35%,#1f1e39 0%,#06091f 55%,#030412 100%);color:#e8e9ef;font-family:"Funnel Display",system-ui,-apple-system,"Segoe UI",sans-serif}
          #seo-fallback > *{opacity:0}
          #seo-fallback .hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}
          #seo-fallback h1{font-size:clamp(2.2rem,7vw,4.5rem);margin:0;letter-spacing:-.02em}
          #seo-fallback .role{color:#9a9eb1;margin:.6em 0 0;font-size:clamp(1rem,2.5vw,1.25rem)}
          #seo-fallback .rest{max-width:860px;margin:0 auto;padding:48px 24px;line-height:1.6;color:#b9bccb}
          #seo-fallback h2{color:#e8e9ef;margin:2em 0 .6em}
          #seo-fallback a{color:#c4b5fd}
        </style>
        <header class="hero">
          <h1>${esc(SITE.name)}</h1>
          <p class="role">${esc(SITE.jobTitle)} · AR / VR · Unity · Agentic AI · ${esc(SITE.worksFor.name)}</p>
        </header>
        <div class="rest">
          <section>
            <h2>About ${esc(SITE.name)}</h2>
            <p>${esc(SITE.description)}</p>
            <p>I'm an XR developer experienced in XR projects for Indian Defence Training, focused on building immersive AR experiences, interactive 3D systems and modern WebXR applications that bridge real and digital worlds. Proficient in Unity, AI integration and cross-platform development.</p>
          </section>
          <section>
            <h2>Projects</h2>
            <ul>
              ${projects
                .map(
                  (p) =>
                    `<li><a href="/projects/${p.slug}/"><strong>${esc(p.name)}</strong></a>${p.sub ? ` – ${esc(p.sub)}` : ""}. ${esc(p.description)}</li>`
                )
                .join("\n              ")}
            </ul>
          </section>
          <section>
            <h2>Experience &amp; expertise</h2>
            ${experiences
              .map((e) => `<h3>${esc(e.title)} · ${esc(e.job)} (${esc(e.date)})</h3><ul>${e.contents.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`)
              .join("\n            ")}
          </section>
          <section>
            <h2>Contact</h2>
            <p>Email: <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> · ${esc(SITE.location.name)}, open to remote work.</p>
            <p>${profiles.map((u) => `<a href="${esc(u)}" rel="me">${esc(new URL(u).hostname.replace("www.", ""))}</a>`).join(" · ")} · <a href="${esc(SITE.resume)}">Résumé (PDF)</a></p>
          </section>
        </div>
      </div>`;

/* ------------------------------------------------------------ project pages */
const projectPage = (p) => {
  const url = `${SITE.url}/projects/${p.slug}/`;
  const title = `${p.name}${p.sub ? " – " + p.sub : ""} | ${SITE.name}`;
  const others = projects.filter((o) => o.slug !== p.slug);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${headTags({ title, description: p.description, url, image: abs(p.ogImage || p.image), type: "article", jsonLd: projectJsonLd(p) })}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=Funnel+Display:wght@400;500;600&display=swap" />
    <style>
      *{box-sizing:border-box}
      html{overflow-x:clip}
      body{margin:0;background:#030412;color:#e8e9ef;font-family:"Funnel Display",system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
      a{color:inherit}
      .wrap{max-width:860px;margin:0 auto;padding:0 max(20px,env(safe-area-inset-left,0px))}
      nav.top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.07)}
      nav.top a{text-decoration:none;color:#9a9eb1;font-size:14px}
      nav.top a.home{font-family:Syne,sans-serif;font-weight:700;color:#e8e9ef;font-size:18px}
      nav.top a:hover{color:#fff}
      header{padding:48px 0 24px}
      .kicker{font-family:Syne,sans-serif;font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#6c7084;margin:0 0 12px}
      h1{font-family:Syne,sans-serif;font-weight:700;font-size:clamp(2.2rem,6vw,3.6rem);line-height:1.05;letter-spacing:-.02em;margin:0}
      .sub{font-size:clamp(1.05rem,2.4vw,1.3rem);color:#9a9eb1;margin:.6em 0 0}
      .hero-img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;border:1px solid rgba(255,255,255,.08);margin:12px 0 32px;background:#0e1019}
      .lead{font-size:1.15rem;color:#d4d6e0}
      ul.points{padding-left:1.2em;color:#b9bccb}
      ul.points li{margin:.5em 0}
      .tags{display:flex;flex-wrap:wrap;gap:8px;margin:28px 0;padding:0;list-style:none}
      .tags li{font-size:13px;color:#9a9eb1;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:4px 12px}
      .cta{display:inline-block;margin:8px 12px 0 0;padding:11px 18px;border-radius:999px;border:1px solid rgba(163,151,230,.45);color:#dcd7f7;text-decoration:none;font-weight:600}
      .cta:hover{background:rgba(163,151,230,.1)}
      .more{margin:56px 0 0;padding-top:24px;border-top:1px solid rgba(255,255,255,.07)}
      .more h2{font-family:Syne,sans-serif;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#6c7084;font-weight:600}
      .more ul{list-style:none;padding:0;display:grid;gap:10px}
      .more a{text-decoration:none;color:#c9cbd6}
      .more a:hover{color:#fff}
      footer{margin-top:64px;padding:24px 0 40px;border-top:1px solid rgba(255,255,255,.07);color:#555a6d;font-size:13px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
    </style>
  </head>
  <body>
    <div class="wrap">
      <nav class="top" aria-label="Site">
        <a class="home" href="/">${esc(SITE.name)}</a>
        <a href="/#work">← All projects</a>
      </nav>
      <main>
        <header>
          <p class="kicker">Project by ${esc(SITE.name)}</p>
          <h1>${esc(p.name)}</h1>
          ${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ""}
        </header>
        <img class="hero-img" src="${esc(p.image)}" alt="${esc(p.name)} – ${esc(p.sub || p.description)}" width="1280" height="720" />
        <p class="lead">${esc(p.description)}</p>
        <h2 class="kicker" style="margin-top:32px">What I built</h2>
        <ul class="points">
          ${p.subDescription.map((s) => `<li>${esc(s)}</li>`).join("\n          ")}
        </ul>
        <ul class="tags" aria-label="Technologies">
          ${p.tags.map((t) => `<li>${esc(t.name)}</li>`).join("")}
        </ul>
        ${p.href ? `<a class="cta" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer">View project ↗</a>` : ""}
        ${(p.extraLinks || []).map((l) => `<a class="cta" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.title || l.label)} ↗</a>`).join("")}
        <a class="cta" href="/#contact">Work with me</a>
        <section class="more">
          <h2>More projects</h2>
          <ul>${others.map((o) => `<li><a href="/projects/${o.slug}/">${esc(o.name)}${o.sub ? ` – ${esc(o.sub)}` : ""}</a></li>`).join("")}</ul>
        </section>
      </main>
      <footer>
        <span>© ${new Date().getFullYear()} ${esc(SITE.name)} · ${esc(SITE.jobTitle)}</span>
        <a href="/">Back to portfolio</a>
      </footer>
    </div>
  </body>
</html>
`;
};

/* ------------------------------------------------------------------ sitemap */
const sitemap = () => {
  const urls = [
    { loc: `${SITE.url}/`, priority: "1.0" },
    ...projects.map((p) => ({ loc: `${SITE.url}/projects/${p.slug}/`, priority: "0.8" })),
    { loc: abs(SITE.resume), priority: "0.5" },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`;
};

/* ------------------------------------------------------------------- plugin */
export default function seoPlugin() {
  return {
    name: "portfolio-seo",
    transformIndexHtml(html) {
      return html
        .replace(
          "<!-- SEO:HEAD -->",
          headTags({ title: SITE.title, description: SITE.description, url: `${SITE.url}/`, image: abs(SITE.image), jsonLd: homeJsonLd })
        )
        .replace("<!-- SEO:FALLBACK -->", fallbackBody());
    },
    // Serve the generated pages in `npm run dev` too
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || "").split("?")[0];
        if (path === "/sitemap.xml") {
          res.setHeader("Content-Type", "application/xml");
          return res.end(sitemap());
        }
        const m = path.match(/^\/projects\/([a-z0-9-]+)\/?$/);
        const p = m && projects.find((x) => x.slug === m[1]);
        if (p) {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.end(projectPage(p));
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
      for (const p of projects) {
        this.emitFile({ type: "asset", fileName: `projects/${p.slug}/index.html`, source: projectPage(p) });
      }
    },
  };
}

export { projects as seoProjects };
