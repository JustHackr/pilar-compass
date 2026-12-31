"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { guideById } from "@/data/sat/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function SatGuidePage() {
  const { t, locale } = useLocale();
  const params = useParams<{ guideId: string }>();
  const guide = guideById(params.guideId);

  if (!guide) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("sat.missing")}</h1>
        <Link className="btn-secondary" href="/sat">
          {t("sat.back")}
        </Link>
      </div>
    );
  }

  const body = locale === "id" ? guide.bodyId : guide.bodyEn;

  return (
    <div className="page-wrap tka-page">
      <p className="eyebrow">{t("sat.guide")}</p>
      <h1>{locale === "id" ? guide.titleId : guide.titleEn}</h1>
      <p className="lede">{locale === "id" ? guide.summaryId : guide.summaryEn}</p>
      <article className="ielts-guide">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
      <div className="tka-actions">
        <Link className="btn-secondary" href={`/sat/${guide.sectionId}`}>
          {t("sat.backSection")}
        </Link>
        <Link className="btn-ghost" href="/sat">
          {t("sat.back")}
        </Link>
      </div>
    </div>
  );
}
