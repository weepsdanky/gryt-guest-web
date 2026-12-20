import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolveLanguage } from "../src/i18n/language.ts";
import { matchSettings } from "../src/packages/settings/src/hooks/settingsMatch.ts";

const zh = JSON.parse(readFileSync("src/i18n/zh-CN.json", "utf8")) as Record<string, string>;
for (const [source, translated] of Object.entries(zh)) {
  assert.ok(translated.trim(), source);
  const placeholders = (text: string) => (text.match(/\{\{\w+\}\}/g) ?? []).sort();
  assert.deepEqual(placeholders(source), placeholders(translated), source);
}
for (const source of ["Accept Invite", "Join", "Server Invite", "Share your screen", "Stop watching",
  "Mute microphone", "Leave voice channel", "Server settings", "Copy invite link", "Create invite"]) {
  assert.match(zh[source], /[\u3400-\u9fff]/, source);
}
assert.equal(resolveLanguage("auto", "zh-Hans-CN"), "zh-CN");
assert.equal(resolveLanguage("auto", "fr-FR"), "en");
assert.equal(resolveLanguage("en", "zh-CN"), "en");
assert.equal(resolveLanguage("zh-CN", "en-US"), "zh-CN");
const entry = { title: zh["Noise reduction"], section: zh.Audio, keywords: ["Noise reduction"], description: "" };
assert.deepEqual(matchSettings([entry], "降噪"), [entry]);
assert.deepEqual(matchSettings([entry], "noise"), [entry]);
console.log("i18n: ok");
