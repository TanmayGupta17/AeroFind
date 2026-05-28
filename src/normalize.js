const SPACE_OR_PUNCTUATION = /[\s,.'’`"()/_-]+/gu;
const DIACRITICS = /\p{Diacritic}/gu;

export function normalize(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase("en")
    .normalize("NFD")
    .replace(DIACRITICS, "")
    .replace(SPACE_OR_PUNCTUATION, " ")
    .trim();
}

export function compact(value) {
  return normalize(value).replace(/\s+/gu, "");
}

export function tokens(value) {
  const normalized = normalize(value);
  return normalized ? normalized.split(/\s+/u) : [];
}
