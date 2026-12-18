import { describe, expect, it } from "vitest";
import universitiesData from "../../data/universities.json";
import type { CalculatorInput, UniversityOption } from "@/types";
import { calculateMatch } from "./scoring";
import {
  filterUniversities,
  groupUniversitiesByCountry,
} from "./universities";

const universities = universitiesData.universities as UniversityOption[];
const national = universities.filter((u) => u.region === "indonesia");
const abroad = universities.filter((u) => u.region === "abroad");

describe("universities.json", () => {
  it("keeps the original 16 entries and adds the requested targets", () => {
    expect(universities.length).toBeGreaterThanOrEqual(95);
    expect(national.length).toBeGreaterThanOrEqual(28);
    expect(abroad.length).toBeGreaterThanOrEqual(67);
    for (const name of [
      "Universitas Indonesia (UI)",
      "Institut Teknologi Bandung (ITB)",
      "Binus University",
      "National University of Singapore (NUS)",
      "University of California, Los Angeles (UCLA)",
    ]) {
      expect(universities.some((u) => u.name === name)).toBe(true);
    }
  });

  it("has unique, non-empty names and only the known fields", () => {
    const names = universities.map((u) => u.name.trim().toLowerCase());
    expect(new Set(names).size).toBe(names.length);
    for (const u of universities) {
      expect(Object.keys(u).sort()).toEqual(["country", "name", "region"]);
      expect(u.name.trim()).toBe(u.name);
      expect(u.name.length).toBeGreaterThan(0);
      expect(u.country.trim().length).toBeGreaterThan(0);
    }
  });

  it("uses valid regions that agree with the country", () => {
    for (const u of universities) {
      expect(["indonesia", "abroad"]).toContain(u.region);
      if (u.region === "indonesia") expect(u.country).toBe("Indonesia");
      else expect(u.country).not.toBe("Indonesia");
    }
  });

  it("scores every university with a valid match percent", () => {
    for (const u of universities) {
      const input: CalculatorInput = {
        subjects: [
          { name: "Matematika", score: 85 },
          { name: "Bahasa Inggris", score: 88 },
        ],
        university: u.name,
        country: u.country,
        region: u.region,
        affordability: "middle_class",
        age: 17,
        intendedMajor: "Computer Science",
        competitionAwards: 1,
      };
      for (const locale of ["en", "id"] as const) {
        const result = calculateMatch(input, locale);
        expect(result.matchPercent).toBeGreaterThanOrEqual(0);
        expect(result.matchPercent).toBeLessThanOrEqual(100);
        expect(result.roadmap.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("filterUniversities", () => {
  it("returns everything with an empty query and 'all'", () => {
    expect(filterUniversities(universities, "")).toHaveLength(
      universities.length,
    );
    expect(filterUniversities(universities, "   ", "all")).toHaveLength(
      universities.length,
    );
  });

  it("filters by region", () => {
    expect(filterUniversities(universities, "", "indonesia")).toEqual(national);
    expect(filterUniversities(universities, "", "abroad")).toEqual(abroad);
  });

  it("matches acronyms case-insensitively", () => {
    const names = filterUniversities(universities, "itb").map((u) => u.name);
    expect(names).toContain("Institut Teknologi Bandung (ITB)");
    expect(
      filterUniversities(universities, "KAIST").map((u) => u.name),
    ).toContain("KAIST");
  });

  it("matches by country and combines words", () => {
    const uk = filterUniversities(universities, "united kingdom");
    expect(uk.length).toBeGreaterThanOrEqual(8);
    expect(uk.every((u) => u.country === "United Kingdom")).toBe(true);
    expect(
      filterUniversities(universities, "oxford kingdom").map((u) => u.name),
    ).toEqual(["University of Oxford"]);
  });

  it("combines query and region", () => {
    expect(filterUniversities(universities, "university", "indonesia").every(
      (u) => u.region === "indonesia",
    )).toBe(true);
    expect(filterUniversities(universities, "zzzz-none")).toEqual([]);
  });
});

describe("groupUniversitiesByCountry", () => {
  it("groups by country without losing entries", () => {
    const groups = groupUniversitiesByCountry(universities);
    const countries = groups.map((g) => g.country);
    expect(new Set(countries).size).toBe(countries.length);
    expect(groups[0].country).toBe("Indonesia");
    expect(
      groups.reduce((n, g) => n + g.universities.length, 0),
    ).toBe(universities.length);
    for (const g of groups) {
      expect(g.universities.every((u) => u.country === g.country)).toBe(true);
    }
  });
});
