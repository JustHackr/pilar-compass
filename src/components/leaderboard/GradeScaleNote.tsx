"use client";

import { useLocale } from "@/lib/i18n/LocaleContext";
import { gradeScalePercent } from "@/lib/leaderboard/points";
import type { TkaTrack } from "@/lib/tka/grade";

export function GradeScaleNote({
  studentTrack,
  contentTrack,
}: {
  studentTrack?: TkaTrack | null;
  contentTrack?: TkaTrack | null;
}) {
  const { t } = useLocale();
  if (!studentTrack || !contentTrack) return null;
  const percent = gradeScalePercent(studentTrack, contentTrack);
  if (percent >= 100) return null;
  return (
    <p className="tka-hint-line tka-scale-note">
      {t("board.scaleNote", { percent })}
    </p>
  );
}

export function BoardAwardNote({
  points,
  duplicate,
  percent,
}: {
  points?: number;
  duplicate?: boolean;
  percent?: number;
}) {
  const { t } = useLocale();
  if (duplicate) {
    return <p className="tka-hint-line">{t("board.alreadyAwarded")}</p>;
  }
  if (!points) return null;
  return (
    <p className="tka-hint-line">
      {percent && percent < 100
        ? t("board.awardedScaled", { points, percent })
        : t("board.awarded", { points })}
    </p>
  );
}
