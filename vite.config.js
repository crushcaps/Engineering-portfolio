import { defineConfig } from "vite";
import { resolve } from "node:path";

const pages = [
  "pedal-generator",
  "rc-catapult",
  "scara-robot",
  "thermal-shade-study",
  "door-jam",
  "screw-tap",
  "makeup-kit",
  "kato-soft-start",
  "wanco-custom-hose",
];

export default defineConfig({
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ...Object.fromEntries(
          pages.map((slug) => [slug, resolve(__dirname, `work/${slug}/index.html`)])
        ),
      },
    },
  },
});
