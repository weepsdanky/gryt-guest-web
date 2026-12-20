import { isElectron } from "./electron.ts";

/** A self-hosted web origin may not be a registered OIDC redirect URI. */
export function guestWebEnabled(): boolean {
  return typeof window !== "undefined" && !isElectron() && window.__GRYT_CONFIG__?.GRYT_GUEST_WEB === true;
}

/** Never send the local URL, server name or invite code to the hosted client. */
export function offerHostedAccount(): void {
  const language = typeof document !== "undefined" ? document.documentElement.lang : navigator.language;
  const message = language.toLowerCase().startsWith("zh")
    ? "在这里接受邀请无需登录。要另开 Gryt 官方网页使用账号吗？当前页面会保留。"
    : "You can accept an invite here without signing in. Open the official Gryt web app in a new tab to use an account?";
  if (window.confirm(message)) {
    window.open("https://app.gryt.chat/", "_blank", "noopener,noreferrer");
  }
}
