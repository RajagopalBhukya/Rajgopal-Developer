import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
const oldOrigin = 'https://rajagopal-bhukya-portfolio.rajagopal-bh-2985.chatgpt.site';
const platformOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
  : process.env.CF_PAGES_URL;
const siteOrigin = new URL(process.env.SITE_ORIGIN || platformOrigin || oldOrigin);
if (siteOrigin.protocol !== 'https:' || siteOrigin.pathname !== '/' || siteOrigin.search || siteOrigin.hash || siteOrigin.username || siteOrigin.password) {
  throw new Error('SITE_ORIGIN must be a bare HTTPS origin, such as https://example.com');
}
const useOrigin = (text) => text.replaceAll(oldOrigin, siteOrigin.origin);
const server = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  for (const slug of ["", "about", "skills", "work", "experience", "contact", "beyond-development"]) {
    globalThis.location = new URL(
      slug ? "/" + slug + "/" : "/",
      siteOrigin,
    );
    const file = "dist/" + (slug ? slug + "/" : "") + "index.html";
    const html = useOrigin(await readFile(file, "utf8"))
      .replace("</head>", '<meta property="og:site_name" content="Dev.Portfolio" /></head>');
    const modulePath = !slug ? "pages/Home" : slug === "beyond-development" ? "pages/Beyond" : "sections/" + slug[0].toUpperCase() + slug.slice(1);
    const {default: Page} = await server.ssrLoadModule("/src/" + modulePath + ".tsx");
    const markup = renderToString(createElement(App, null, createElement(Page)));
    await writeFile(
      file,
      html.replace(
        '<div id="root"></div>',
        () => '<div id="root">' + useOrigin(markup) + "</div>",
      ),
    );
  }
  for (const name of ["sitemap.xml", "robots.txt"]) {
    const path = "dist/" + name;
    await writeFile(path, useOrigin(await readFile(path, "utf8")));
  }
} finally {
  await server.close();
}
