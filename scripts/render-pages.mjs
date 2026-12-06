import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  for (const slug of ["", "about", "skills", "work", "experience", "contact", "beyond-development"]) {
    globalThis.location = new URL(
      slug ? "/" + slug + "/" : "/",
      "https://rajagopal-bhukya-portfolio.rajagopal-bh-2985.chatgpt.site",
    );
    const file = "dist/" + (slug ? slug + "/" : "") + "index.html";
    const html = await readFile(file, "utf8");
    const modulePath = !slug ? "pages/Home" : slug === "beyond-development" ? "pages/Beyond" : "sections/" + slug[0].toUpperCase() + slug.slice(1);
    const {default: Page} = await server.ssrLoadModule("/src/" + modulePath + ".tsx");
    const markup = renderToString(createElement(App, null, createElement(Page)));
    await writeFile(
      file,
      html.replace(
        '<div id="root"></div>',
        () => '<div id="root">' + markup + "</div>",
      ),
    );
  }
} finally {
  await server.close();
}
