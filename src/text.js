export function normalizeArabicSearch(value) {
  return String(value ?? "").normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .toLocaleLowerCase("ar").trim();
}
