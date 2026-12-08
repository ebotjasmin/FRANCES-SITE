const sources = [
  "instagram",
  "tiktok",
  "facebook",
  "whatsapp",
  "google",
  "youtube",
];

const mediums = [
  "bio",
  "stories",
  "social",
  "status",
  "organic",
  "video",
];

const campaigns = [
  "matriculas",
  "janeiro",
  "teste-de-nivel",
  "cursos",
  "tcf",
  "delf",
];

export function campaignLocation() {
  const url = new URL(window.location.href);

  const clean = new URL(
    url.origin + url.pathname
  );

  const allowed = {
    utm_source: sources,
    utm_medium: mediums,
    utm_campaign: campaigns,
  };

  for (const [key, values] of Object.entries(allowed)) {
    const value = url.searchParams.get(key);

    if (value && values.includes(value)) {
      clean.searchParams.set(key, value);
    }
  }

  return clean.toString();
}

export function safeReferrer() {
  try {
    const referrer = new URL(document.referrer);

    if (
      referrer.protocol === "https:" ||
      referrer.protocol === "http:"
    ) {
      return referrer.origin + "/";
    }
  } catch {}

  return "";
}
