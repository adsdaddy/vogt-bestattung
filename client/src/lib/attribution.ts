export type LeadAttribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  gclid?: string;
  landingPage?: string;
  referrer?: string;
};

const STORAGE_KEY = "vogt_lead_attribution";

function compact(attribution: LeadAttribution): LeadAttribution {
  return Object.fromEntries(
    Object.entries(attribution).filter(([, value]) => Boolean(value)),
  ) as LeadAttribution;
}

export function captureLeadAttribution(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const previous = getLeadAttribution();
  const firstLandingPage = previous.landingPage || `${window.location.pathname}${window.location.search}`;
  const firstReferrer = previous.referrer || document.referrer || undefined;

  const next = compact({
    ...previous,
    source: params.get("utm_source") || previous.source,
    medium: params.get("utm_medium") || previous.medium,
    campaign: params.get("utm_campaign") || previous.campaign,
    term: params.get("utm_term") || previous.term,
    content: params.get("utm_content") || previous.content,
    gclid: params.get("gclid") || previous.gclid,
    landingPage: firstLandingPage,
    referrer: firstReferrer,
  });

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable in hardened browser modes; the form still works.
  }
}

export function getLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") return {};
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as LeadAttribution) : {};
  } catch {
    return {};
  }
}
