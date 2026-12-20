import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import {copyPage} from "../theme.mjs";
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const p = await b.newPage({
  permissions: ["clipboard-read", "clipboard-write"],
});
p.setDefaultTimeout(12000);
p.on("pageerror", (e) => console.log(e.message));
const url = process.env.URL || "http://localhost:4182/";
const data = JSON.parse(fs.readFileSync("docs/.vitepress/theme/data.json"));
let n = 0;
for (const item of data) {
  await p.goto(url + item.id + ".html");
  await p.waitForFunction(
    () => document.querySelector("#app")?.__vue_app__ !== undefined,
  );
  for (const x of item.match ? [item.match, item.html] : [item.html]) {
    if (x !== item.match && item.match) {
      await p
        .getByRole("button", {
          name: item.id === "index" ? "Service application" : "Usage example",
          exact: true,
        })
        .click();
      await p.waitForFunction(() =>
        document.querySelector("iframe").src.includes("demo-"),
      );
    }
    for (let w of [1280, 320]) {
      await p.setViewportSize({ width: w, height: 800 });
      await p.waitForTimeout(45);
      for (let s of [p, p.frames()[1]])
        if (
          s &&
          (await s.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          ))
        )
          throw new Error(
            "overflow " + item.id + " " + w + " " + (s===p?"docs":"preview"),
            item.id,
            w,
            x === item.match,
            s === p ? "page" : "frame",
          );
    }
    const click = async (text) =>
      p.getByRole("button", { name: text, exact: true }).click();
    const formatted = x === item.match ? item.formattedMatch : item.formatted;
    const display = p.getByLabel("Example HTML source");
    const numbering = p.getByRole("button", { name: "Line numbers", exact: true });
    if (await numbering.getAttribute("aria-pressed") === "false") await numbering.click();
    assert.equal(await display.locator("[data-line]").count(), formatted.split("\n").length);
    assert.equal(await display.locator("code").textContent(), formatted);
    assert(await display.locator('span[data-token="tag"]').count() > 0);
    await click("Copy code");
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()).then(t=>t.replace(/\r\n/g,'\n')), formatted);
    await click("Full HTML");
    await click("Copy code");
    const html = await p.evaluate(() => navigator.clipboard.readText()).then(t=>t.replace(/\r\n/g,'\n'));
    assert.equal(html, copyPage(formatted));
    assert.equal(await display.locator("code").textContent(), html);
    n++;
  }
  console.log(item.id, n);
}
await b.close();
