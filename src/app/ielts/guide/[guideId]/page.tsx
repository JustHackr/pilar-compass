"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { guideById } from "@/data/ielts/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function IeltsGuidePage() {
  const { t, locale } = useLocale();
  const params = useParams<{ guideId: string }>();
  const guide = guideById(params.guideId);

  if (!guide) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("ielts.missing")}</h1>
        <Link className="btn-secondary" href="/ielts">
          {t("ielts.back")}
        </Link>
      </div>
    );
  }

  const body = locale === "id" ? guide.bodyId : guide.bodyEn;

  return (
    <div className="page-wrap tka-page">
      <p className="eyebrow">{t("ielts.guide")}</p>
      <h1>{locale === "id" ? guide.titleId : guide.titleEn}</h1>
      <p className="lede">{locale === "id" ? guide.summaryId : guide.summaryEn}</p>
      <article className="ielts-guide">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
      <div className="tka-actions">
        <Link className="btn-secondary" href={`/ielts/${guide.sectionId}`}>
          {t("ielts.backSection")}
        </Link>
        <Link className="btn-ghost" href="/ielts">
          {t("ielts.back")}
        </Link>
      </div>
    </div>
  );
}
