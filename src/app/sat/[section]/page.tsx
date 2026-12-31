"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  guidesForSection,
  isSatSectionId,
  practiceForSection,
  sectionById,
} from "@/data/sat/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function SatSectionPage() {
  const { t, locale } = useLocale();
  const params = useParams<{ section: string }>();
  const section = isSatSectionId(params.section) ? sectionById(params.section) : undefined;

  if (!section) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("sat.missing")}</h1>
        <Link className="btn-secondary" href="/sat">
          {t("sat.back")}
        </Link>
      </div>
    );
  }

  const guides = guidesForSection(section.id);
  const sets = practiceForSection(section.id);

  return (
    <div className="page-wrap tka-page">
      <p className="eyebrow">{t("sat.hub.eyebrow")}</p>
      <h1>{locale === "id" ? section.titleId : section.titleEn}</h1>
      <p className="lede">{locale === "id" ? section.ledeId : section.ledeEn}</p>

      <h2 className="tka-section">{t("sat.guides")}</h2>
      <div className="tka-skill-list">
        {guides.map((guide) => (
          <Link key={guide.id} href={`/sat/guide/${guide.id}`} className="tka-skill">
            <h3>{locale === "id" ? guide.titleId : guide.titleEn}</h3>
            <p>{locale === "id" ? guide.summaryId : guide.summaryEn}</p>
          </Link>
        ))}
      </div>

      <h2 className="tka-section">{t("sat.practice")}</h2>
      <div className="tka-grade-grid">
        {sets.map((set) => (
          <Link key={set.id} href={`/sat/practice/${set.id}`} className="tka-card">
            <h3>{locale === "id" ? set.titleId : set.titleEn}</h3>
            <p>{locale === "id" ? set.ledeId : set.ledeEn}</p>
          </Link>
        ))}
      </div>

      <p>
        <Link className="btn-secondary" href="/sat">
          {t("sat.back")}
        </Link>
      </p>
    </div>
  );
}
