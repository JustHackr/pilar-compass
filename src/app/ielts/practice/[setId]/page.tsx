"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { IeltsQuiz } from "@/components/ielts/IeltsQuiz";
import { IeltsSpeaking } from "@/components/ielts/IeltsSpeaking";
import { IeltsWriting } from "@/components/ielts/IeltsWriting";
import { practiceById } from "@/data/ielts/bank";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function IeltsPracticePage() {
  const { t, locale } = useLocale();
  const params = useParams<{ setId: string }>();
  const set = practiceById(params.setId);

  if (!set) {
    return (
      <div className="page-wrap tka-page">
        <h1>{t("ielts.missing")}</h1>
        <Link className="btn-secondary" href="/ielts">
          {t("ielts.back")}
        </Link>
      </div>
    );
  }

  return (
    <div className="page-wrap tka-page tka-lesson">
      <p className="eyebrow">{t("ielts.practice")}</p>
      <h1>{locale === "id" ? set.titleId : set.titleEn}</h1>
      <p className="lede">{locale === "id" ? set.ledeId : set.ledeEn}</p>
      {set.kind === "quiz" ? <IeltsQuiz set={set} /> : null}
      {set.kind === "writing" ? <IeltsWriting set={set} /> : null}
      {set.kind === "speaking" ? <IeltsSpeaking set={set} /> : null}
      <p>
        <Link className="btn-secondary" href={`/ielts/${set.sectionId}`}>
          {t("ielts.backSection")}
        </Link>
      </p>
    </div>
  );
}
