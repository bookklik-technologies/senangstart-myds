import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: [],
});
const p = await b.newPage();
p.setDefaultTimeout(2300);
p.on(
  "pageerror",
  (e) => ((process.exitCode = 1), console.log("ERR", e.message)),
);
p.on("console", (e) => {
  if (["error", "warning"].includes(e.type()))
    console.log(e.text().slice(0, 160));
});
const url = process.argv[2] || "http://localhost:4182/coverage.html";
await p.goto(url);
await p.waitForTimeout(300);
const count = async (n) => assert.equal(await p.locator("article").count(), n);
await count(48);
for (const [key, n] of [
  ["Design only", 9],
  ["Develop only", 16],
  ["Both", 23],
  ["All", 48],
]) {
  await p.getByLabel("Source overlap").selectOption(key);
  await count(n);
}
await p.getByLabel("Search coverage").fill("skip-link");
await count(1);
await p.getByText("Clear filters").click();
await count(48);
await p.setViewportSize({ width: 320, height: 740 });
console.log(
  "width",
  await p.evaluate(() => document.documentElement.scrollWidth),
);
await p.getByLabel("Search coverage").fill("switch");
await p
  .locator("article")
  .getByText("Switch / Toggle →", { exact: true })
  .click();
await p.waitForTimeout(200);
console.log(p.url(), await p.locator("h1").innerText());
await p.getByRole('button',{name:'Usage example'}).click();
await p.frameLocator("iframe").locator("button").first().click();
console.log(
  await p
    .frameLocator("iframe")
    .locator("button")
    .first()
    .getAttribute("aria-checked"),
);
await b.close();
