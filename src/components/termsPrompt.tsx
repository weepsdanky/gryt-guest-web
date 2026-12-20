import { useTranslation } from "react-i18next";
import { GUIDELINES_URL, TERMS_URL } from "@gryt/core";

import { ConfirmDialog } from "@/socket/src/components/ConfirmDialog";

import { termsGate, useAskingToAgree } from "../lib/termsGate";

/** Asked before the first message leaves this device. The phone app asks with the same words. */
export function TermsPrompt() {
  const { t } = useTranslation();
  const open = useAskingToAgree();

  return (
    <ConfirmDialog
      open={open}
      title={t("Before you post")}
      description={
        /* Spans, because the description is a <p> and a second paragraph can't go inside one. */
        <>
          <span className="block">
            {t("Please agree to the")}{" "}
            <a className="gryt-link" href={TERMS_URL} target="_blank" rel="noopener noreferrer">
              {t("Terms of Use")}
            </a>{" "}
            {t("and the")}{" "}
            <a className="gryt-link" href={GUIDELINES_URL} target="_blank" rel="noopener noreferrer">
              {t("Community Guidelines")}
            </a>
            .
          </span>
          <span className="mt-2 block">
            {t("Abusive content and abusive people aren’t tolerated. You can report both, and block anyone who bothers you.")}
          </span>
        </>
      }
      cancelLabel={t("Not now")}
      focusCancel
      confirmLabel={t("Agree")}
      confirmTone="primary"
      onConfirm={termsGate.agree}
      onCancel={termsGate.decline}
    />
  );
}
