"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { SatQuiz } from "@/components/sat/SatQuiz";
import { practiceById } from "@/data/sat/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function SatPracticePage() {
  const { t, locale } = useLocale();
  const params = useParams<{ setId: string }>();
  const set = practiceById(params.setId);

  if (!set) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("sat.missing")}</h1>
        <Link className="btn-secondary" href="/sat">
          {t("sat.back")}
        </Link>
      </div>
    );
  }

  return (
    <div className="page-wrap tka-page tka-lesson">
      <p className="eyebrow">{t("sat.practice")}</p>
      <h1>{locale === "id" ? set.titleId : set.titleEn}</h1>
      <p className="lede">{locale === "id" ? set.ledeId : set.ledeEn}</p>
      <SatQuiz set={set} />
      <p>
        <Link className="btn-secondary" href={`/sat/${set.sectionId}`}>
          {t("sat.backSection")}
        </Link>
      </p>
    </div>
  );
}
