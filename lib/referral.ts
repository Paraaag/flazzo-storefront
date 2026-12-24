export const referralOptions = [
  { source: "none", label: "No one" },
  { source: "maid", label: "My maid" },
  { source: "friend", label: "A friend" },
] as const;

export type Referral = { source: (typeof referralOptions)[number]["source"]; detail: string };
export const noReferral: Referral = { source: "none", detail: "" };

export function restoreReferral(value: unknown): Referral {
  if (value && typeof value === "object" && "source" in value && "detail" in value &&
      (value.source === "maid" || value.source === "friend") && typeof value.detail === "string") {
    return { source: value.source, detail: value.detail };
  }
  return noReferral;
}

function friendNumber(raw: string) {
  return raw.trim().replace(/[\s()-]/g, "").replace(/^(?:\+?91|0)(?=\d{10}$)/, "");
}

export function referralError(referral: Referral) {
  if (referral.source === "maid" && !referral.detail.trim()) return "Enter your maid’s name or ID.";
  if (referral.source === "friend" && !/^[6-9]\d{9}$/.test(friendNumber(referral.detail))) {
    return "Enter your friend’s 10-digit Indian WhatsApp number.";
  }
  return "";
}

export function referralText(referral: Referral) {
  if (referral.source === "maid") return `Maid · ${referral.detail.trim()}`;
  if (referral.source === "friend") return `Friend · +91 ${friendNumber(referral.detail)}`;
  return "No one";
}
