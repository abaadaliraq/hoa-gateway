function getLink(key, value) {
  if (typeof value !== "string") return null;
  if (key === "phone") {
    return /^tel:\+[1-9]\d{1,14}$/.test(value) ? value : null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

const destinations = window.HOUSE_OF_ANTIQUES_LINKS ?? {};

for (const anchor of document.querySelectorAll("a[data-link]")) {
  const key = anchor.dataset.link;
  const href = getLink(key, destinations[key]);
  if (!href) continue;

  anchor.href = href;
  anchor.removeAttribute("role");
  anchor.removeAttribute("aria-disabled");
}
