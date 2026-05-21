const SE_MAP: Record<string, string> = {
  å: "a",
  ä: "a",
  ö: "o",
  Å: "a",
  Ä: "a",
  Ö: "o",
  é: "e",
  É: "e",
  ü: "u",
  Ü: "u",
};

export function slugify(input: string): string {
  return input
    .split("")
    .map((c) => SE_MAP[c] ?? c)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function fastighetSlug(beteckning: string): string {
  return slugify(beteckning);
}

export function kommunSlug(kommun: string): string {
  return slugify(kommun);
}
