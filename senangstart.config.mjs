import { theme } from "./theme.mjs";
export default {
  content: ["./examples/*.html", "./matches/*.html", "./docs/.vitepress/theme/*.vue", "./prepare.mjs"],
  theme,
  darkMode: ["selector", ".dark"],
  output: { css: "./docs/public/ui.css", minify: true },
};
