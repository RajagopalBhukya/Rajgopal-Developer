import { defineConfig } from "vite";
export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        ...["about", "skills", "work", "experience", "contact","beyond-development"].map(
          (slug) => slug + "/index.html",
        ),
      ],
    },
  },
});
