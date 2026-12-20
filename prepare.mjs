import fs from "node:fs";
import { page } from "./theme.mjs";
import { formatSnippet } from "./format-example.mjs";
const pub = "docs/public/";
fs.mkdirSync(pub, { recursive: true });
for (const [name, p] of Object.entries({
  inter: "@fontsource-variable/inter/index.css",
  poppins: "@fontsource/poppins/latin-600.css",
})) {
  const src = "node_modules/" + p,
    css = fs.readFileSync(src, "utf8");
  fs.writeFileSync(pub + name + ".css", css);
  fs.mkdirSync(pub + "files", { recursive: true });
  for (const [, file] of css.matchAll(/url\(\.\/(files\/[^)]+)\)/g))
    fs.copyFileSync(src.slice(0, src.lastIndexOf("/") + 1) + file, pub + file);
  fs.copyFileSync(
    src.slice(0, src.lastIndexOf("/") + 1) + "LICENSE",
    pub + name + "-LICENSE.txt",
  );
}
for (const [lib, file] of [
  ["icons", "senangstart-icon.min.js"],
  ["actions", "senangstart-actions.min.js"],
  ["css", "senangstart-css.min.js"],
]) {
  const dir = "node_modules/@bookklik/senangstart-" + lib + "/";
  fs.copyFileSync(dir + "dist/" + file, pub + file);
  fs.copyFileSync(
    lib === "actions" ? "licenses/senangstart-actions-LICENSE.txt" : dir + "LICENSE.md",
    pub + lib + "-LICENSE.txt",
  );
}
const entries = JSON.parse(fs.readFileSync("catalog.json"));
const provenance=JSON.parse(fs.readFileSync('primary-examples.json'))
const hints=JSON.parse(fs.readFileSync('interaction-hints.json'))

const assetBase =
  "https://raw.githubusercontent.com/govtechmy/myds/c7cac053f20abcde66b871e431a937bff4234279/apps/docs/public/assets/content4/";
fs.cpSync("media", pub + "media", { recursive: true });
for (const item of entries) {
  if (item.kind || item.id === "index") {
    item.match =
      item.id === "index"
        ? ["button", "tag"]
            .map((k) => fs.readFileSync(`matches/${k}.html`, "utf8"))
            .join('\n<div space="h:medium-3x"></div>\n')
            .trim()
        : fs.readFileSync(`matches/${item.id}.html`, "utf8").trim();
    if (
      !item.match ||
      /<(script|style)\b|\s(class|style|on\w+)=/i.test(item.match)
    )
      throw Error("Invalid visual reference: " + item.id);
    if(item.kind) {
      if(!provenance[item.id]?.exampleURL) throw Error('No primary preview source: '+item.id)
      Object.assign(item,provenance[item.id])
    }
    item.hint=hints[item.id]||'Activate a button to try local feedback.'
    item.engine=item.match.includes('ss-data')?'Actions':['input','textarea','details','link','table','date-field','radio','checkbox','skiplink','breadcrumb','footer','footer-logo','announcebar','backlink'].includes(item.id)?'Native':'Presentation'
    fs.writeFileSync(
      pub + "visual-" + item.id + ".html",
      page(item.match.replaceAll(assetBase, "./media/"), "./"),
    );
  }
  item.html = fs.readFileSync(`examples/${item.id}.html`, "utf8").trim();
  item.formatted = await formatSnippet(item.html);
  if (item.match) item.formattedMatch = await formatSnippet(item.match);
  fs.writeFileSync(
    `docs/${item.id}.md`,
    `---\ntitle: ${item.title}\npattern: ${item.id}\n---\n`,
  );
  fs.writeFileSync(pub + "demo-" + item.id + ".html", page(item.html, "./"));
}
fs.writeFileSync("docs/.vitepress/theme/data.json", JSON.stringify(entries));
// Treat the component indexes as contracts. An alias must be assigned exactly once.
const upstream = JSON.parse(fs.readFileSync("upstream.json"));
const rows = entries
  .filter((x) => x.kind)
  .sort((a, b) => a.title.localeCompare(b.title));
if (
  new Set(entries.map((x) => x.id)).size !== entries.length ||
  rows.length !== 48
)
  throw Error("Duplicate route or unexpected component count");
for (const key of ["design", "develop"]) {
  const slugs = rows.flatMap((x) => x[key]);
  if (
    JSON.stringify(slugs.sort()) !== JSON.stringify([...upstream[key]].sort())
  )
    throw Error("Incomplete or repeated source mapping: " + key);
}
for (const row of rows) {
  if (
    !row.html ||
    !row.variants ||
    !row.states ||
    !row.gap ||
    !(row.design.length + row.develop.length)
  )
    throw Error("Incomplete row: " + row.id);
  if (/<(script|style)\b|\s(class|style|on\w+)=/i.test(row.html))
    throw Error("Non-native example: " + row.id);
}
console.log(
  `Verified ${rows.length} component pages against ${upstream.design.length} Design and ${upstream.develop.length} Develop entries`,
);
const csv = [
  [
    "Component",
    "Route",
    "Design slugs",
    "Develop slugs",
    "Usage recipe engine",
    "Usage recipe variants",
    "Usage recipe states",
    "Limitations / notes",
    "Selected upstream topics",
    "Source revision",
    "Primary source","Preview implementation","Source type","Revision action","Scope and differences","Live view engine","Live view instructions",
  ],
  ...rows.map((x) => [
    x.title,
    x.id,
    x.design.join(" / "),
    x.develop.join(" / "),
    x.kind,
    x.variants,
    x.states,
    x.gap,
    x.topics.join("; "),
    upstream.commit,
    x.exampleURL,x.helperURL||"",x.develop.length?"Develop preview":"Design illustration",x.revisionAction,x.scopeNote,x.engine,x.hint,
  ]),
]
  .map((r) => r.map((v) => '"' + v.replaceAll('"', '""') + '"').join(","))
  .join("\r\n");
fs.writeFileSync(pub + "coverage.csv", "\uFEFF" + csv);
fs.writeFileSync(
  "docs/coverage.md",
  "---\ntitle: Coverage matrix\npattern: coverage\n---\n",
);

