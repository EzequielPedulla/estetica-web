const DIACRITICS_RE = new RegExp("[̀-ͯ]", "g");

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(DIACRITICS_RE, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
