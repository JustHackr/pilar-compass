"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  guidesForSection,
  isIeltsSectionId,
  practiceForSection,
  sectionById,
} from "@/data/ielts/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function IeltsSectionPage() {
  const { t, locale } = useLocale();
  const params = useParams<{ section: string }>();
  const section = isIeltsSectionId(params.section) ? sectionById(params.section) : undefined;

  if (!section) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("ielts.missing")}</h1>
        <Link className="btn-secondary" href="/ielts">
          {t("ielts.back")}
        </Link>
      </div>
    );
  }

  const guides = guidesForSection(section.id);
  const sets = practiceForSection(section.id);

  return (
    <div className="page-wrap tka-page">
      <p className="eyebrow">{t("ielts.hub.eyebrow")}</p>
      <h1>{locale === "id" ? section.titleId : section.titleEn}</h1>
      <p className="lede">{locale === "id" ? section.ledeId : section.ledeEn}</p>

      <h2 className="tka-section">{t("ielts.guides")}</h2>
      <div className="tka-skill-list">
        {guides.map((guide) => (
          <Link key={guide.id} href={`/ielts/guide/${guide.id}`} className="tka-skill">
            <h3>{locale === "id" ? guide.titleId : guide.titleEn}</h3>
            <p>{locale === "id" ? guide.summaryId : guide.summaryEn}</p>
          </Link>
        ))}
      </div>

      <h2 className="tka-section">{t("ielts.practice")}</h2>
      <div className="tka-grade-grid">
        {sets.map((set) => (
          <Link key={set.id} href={`/ielts/practice/${set.id}`} className="tka-card">
            <h3>{locale === "id" ? set.titleId : set.titleEn}</h3>
            <p>{locale === "id" ? set.ledeId : set.ledeEn}</p>
            {set.transcriptBased ? <p className="tka-source">{t("ielts.transcriptNote")}</p> : null}
          </Link>
        ))}
      </div>

      <p>
        <Link className="btn-secondary" href="/ielts">
          {t("ielts.back")}
        </Link>
      </p>
    </div>
  );
}
