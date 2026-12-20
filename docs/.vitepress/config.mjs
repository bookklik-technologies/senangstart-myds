import { defineConfig } from "vitepress";
export default defineConfig({
  title: "SenangStart × MYDS",
  description:
    "An independent HTML pattern library for Malaysian public services.",
  base: process.env.BASE || "/",
  appearance: true,
  head: [
    ["link", { rel: "stylesheet", href: "ui.css" }],
    ["link", { rel: "stylesheet", href: "inter.css" }],
    ["link", { rel: "stylesheet", href: "poppins.css" }],
  ],
});
