"use client";

import Link from "next/link";
import {
  IELTS_OFFICIAL_RESOURCES,
  IELTS_SECTIONS,
  guidesForSection,
  practiceForSection,
} from "@/data/ielts/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function IeltsHubPage() {
  const { t, locale } = useLocale();

  return (
    <div className="page-wrap tka-page">
      <p className="eyebrow">{t("ielts.hub.eyebrow")}</p>
      <h1>{t("ielts.hub.title")}</h1>
      <p className="lede">{t("ielts.hub.lede")}</p>
      <p className="tka-hint-line">{t("tka.board.lede")}</p>

      <div className="tka-grade-grid">
        {IELTS_SECTIONS.map((section) => (
          <Link key={section.id} href={`/ielts/${section.id}`} className="tka-card">
            <h2>{locale === "id" ? section.titleId : section.titleEn}</h2>
            <p>{locale === "id" ? section.ledeId : section.ledeEn}</p>
            <p>
              {t("ielts.sectionMeta", {
                guides: guidesForSection(section.id).length,
                sets: practiceForSection(section.id).length,
              })}
            </p>
          </Link>
        ))}
      </div>

      <h2 className="tka-section">{t("ielts.official")}</h2>
      <p className="lede">{t("ielts.officialLede")}</p>
      <div className="tka-grade-grid">
        {IELTS_OFFICIAL_RESOURCES.map((resource) => (
          <a
            key={resource.id}
            className="tka-card"
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="eyebrow">{t("ielts.officialBadge")}</p>
            <h3>{locale === "id" ? resource.titleId : resource.titleEn}</h3>
            <p>{locale === "id" ? resource.blurbId : resource.blurbEn}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
