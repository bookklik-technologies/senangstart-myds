import { defineConfig } from "vitepress";
const base = process.env.BASE || "/";
export default defineConfig({
  title: "SenangStart × MYDS",
  description:
    "An independent HTML pattern library for Malaysian public services.",
  base,
  appearance: true,
  locales: {
    root: { label: "English", lang: "en" },
    ms: {
      label: "Bahasa Melayu",
      lang: "ms",
      link: "/ms/",
      description:
        "Koleksi corak HTML oleh komuniti untuk perkhidmatan awam Malaysia.",
    },
  },
  head: [
    ["link", { rel: "stylesheet", href: base + "ui.css" }],
    ["link", { rel: "stylesheet", href: base + "inter.css" }],
    ["link", { rel: "stylesheet", href: base + "poppins.css" }],
  ],
});
