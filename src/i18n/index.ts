import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { isElectron } from "../lib/electron";
import { preference, resolveLanguage, savePreference, type Preference } from "./language";
import zh from "./zh-CN.json";

let selected: Preference = isElectron() ? "en" : preference() ?? window.__GRYT_CONFIG__?.GRYT_WEB_LANGUAGE ?? "auto";

export function currentPreference() {
  return selected;
}

// English source text is the fallback. Dots and colons in sentences are literal.
i18n.on("languageChanged", (lang) => { document.documentElement.lang = lang; });
void i18n.use(initReactI18next).init({
  resources: { en: { translation: {} }, "zh-CN": { translation: zh } },
  lng: resolveLanguage(selected, navigator.language),
  fallbackLng: "en",
  initAsync: false,
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false }, // React escapes text nodes.
});

export function chooseLanguage(value: Preference) {
  selected = value;
  savePreference(value);
  void i18n.changeLanguage(resolveLanguage(value, navigator.language));
}

// Server errors are untrusted text, never interpolation templates or arbitrary keys.
export function translateError(message: string) {
  return Object.prototype.hasOwnProperty.call(zh, message) ? i18n.t(message) : message;
}
