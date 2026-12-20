// Run against an already deployed web client. Never accept the preview invite.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const origin = new URL(process.argv[2]).origin;
const host = process.argv[3] || new URL(origin).host;
const invite = new URL("/invite", origin);
invite.searchParams.set("host", host);
invite.searchParams.set("code", "demo");

const offlineConfig = process.env.GRYT_TEST_INLINE_CONFIG === "true";
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || undefined });
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ locale: offlineConfig ? "en-US" : "zh-CN", viewport: { width, height: 840 } });
    page.setDefaultNavigationTimeout(75000);
    if (offlineConfig) await page.route("**/config.js*", (route) => route.abort());
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("request", (req) => {
      if (new URL(req.url()).hostname === "auth.gryt.chat") errors.push("Unexpected account lookup");
    });
    const button = (name) => page.getByRole("button", { name, exact: true });
    await page.goto(invite.href, { waitUntil: "domcontentloaded" });
    await button("接受邀请").waitFor();
    await page.getByText(host, { exact: true }).last().waitFor();
    assert.equal(new URL(page.url()).origin, origin);
    const box = await button("接受邀请").boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= width);
    await page.getByRole("combobox", { name: "语言", exact: true }).selectOption("en");
    await button("Accept Invite").waitFor();
    assert.equal(await button("接受邀请").count(), 0);
    await page.reload({ waitUntil: "domcontentloaded" });
    await button("Accept Invite").waitFor();
    await page.getByRole("combobox", { name: "Language", exact: true }).selectOption(offlineConfig ? "zh-CN" : "auto");
    await button("接受邀请").waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
    await button("取消").click();
    await button("我自己逛逛").click();
    await page.getByText("通过邀请加入", { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log(origin, width, "passed");
  }
} finally {
  await browser.close();
}
