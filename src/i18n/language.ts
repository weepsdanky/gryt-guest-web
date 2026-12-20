export type Language = "zh-CN" | "en";
export type Preference = Language | "auto";

const key = "gryt.web.language";

export function preference(): Preference | null {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "zh-CN" || saved === "en" || saved === "auto") return saved;
  } catch { /* Private browsing may block storage. */ }
  return null;
}

export function savePreference(value: Preference) {
  try {
    localStorage.setItem(key, value);
  } catch { /* The current tab can still switch languages. */ }
}

export function resolveLanguage(choice: Preference, browser: string): Language {
  if (choice !== "auto") return choice;
  return /^zh(?:-|$)/i.test(browser) ? "zh-CN" : "en";
}
