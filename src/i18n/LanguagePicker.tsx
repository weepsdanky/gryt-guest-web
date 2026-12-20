import { useTranslation } from "react-i18next";

import { isElectron } from "../lib/electron";
import { chooseLanguage, currentPreference } from "./index";

export function LanguagePicker() {
  const { t } = useTranslation();
  if (isElectron()) return null;
  return (
    <select
      aria-label={t("Language")}
      value={currentPreference()}
      onChange={({ target: { value } }) => {
        if (value === "auto" || value === "en" || value === "zh-CN") chooseLanguage(value);
      }}
      className="ml-auto min-w-0 max-w-full cursor-pointer rounded-md border border-gryt-border bg-gryt-surface px-2 py-1 text-sm text-gryt-text"
    >
      <option value="zh-CN" lang="zh-CN">简体中文</option>
      <option value="en" lang="en">English</option>
      <option value="auto">{t("Browser default")}</option>
    </select>
  );
}
