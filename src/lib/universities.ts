import type { UniversityOption } from "@/types";

export type UniversityRegionFilter = "all" | UniversityOption["region"];

export type UniversityGroup = {
  country: string;
  universities: UniversityOption[];
};

/** Lowercase and strip accents so "Zurich" matches "Zürich"-style spellings. */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Filter the university list by region and a free-text query.
 * Every query word must appear in the name or country, so "korea",
 * "itb", and "london uk" style searches all work.
 */
export function filterUniversities(
  list: UniversityOption[],
  query: string,
  region: UniversityRegionFilter = "all",
): UniversityOption[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return list.filter((u) => {
    if (region !== "all" && u.region !== region) return false;
    if (words.length === 0) return true;
    const haystack = normalize(`${u.name} ${u.country}`);
    return words.every((w) => haystack.includes(w));
  });
}

/** Group universities by country, keeping the order each country first appears. */
export function groupUniversitiesByCountry(
  list: UniversityOption[],
): UniversityGroup[] {
  const groups = new Map<string, UniversityOption[]>();
  for (const u of list) {
    const bucket = groups.get(u.country);
    if (bucket) bucket.push(u);
    else groups.set(u.country, [u]);
  }
  return [...groups].map(([country, universities]) => ({
    country,
    universities,
  }));
}
