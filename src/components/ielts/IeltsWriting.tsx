"use client";

import { useState } from "react";
import type { IeltsPracticeSet } from "@/data/ielts/types";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { completeIeltsPractice, type BoardAwardPayload } from "@/lib/leaderboard/client";
import { BoardAwardNote } from "@/components/leaderboard/GradeScaleNote";
import { useTkaMe } from "@/components/tka/TkaGate";

export function IeltsWriting({ set }: { set: IeltsPracticeSet }) {
  const { t, locale } = useLocale();
  const { reload } = useTkaMe();
  const task = set.writing;
  const [draft, setDraft] = useState("");
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [showOutline, setShowOutline] = useState(false);
  const [award, setAward] = useState<BoardAwardPayload | null>(null);
  const [saving, setSaving] = useState(false);

  if (!task) return null;

  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const outline = locale === "id" ? task.outlineId : task.outlineEn;

  return (
    <div>
      <section className="tka-passage">
        <p className="tka-passage-label">
          {t("ielts.task", { n: task.task })}
        </p>
        <p>{task.prompt}</p>
      </section>

      <label className="ielts-draft">
        <span>{t("ielts.draft")}</span>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={12}
        />
      </label>
      <p className="tka-source">{t("ielts.wordCount", { n: words })}</p>

      <h2 className="tka-section">{t("ielts.rubric")}</h2>
      <ul className="ielts-rubric">
        {task.rubric.map((item, i) => (
          <li key={item.criterionEn}>
            <label>
              <input
                type="checkbox"
                checked={Boolean(checked[i])}
                onChange={() =>
                  setChecked((prev) => ({ ...prev, [i]: !prev[i] }))
                }
              />
              <strong>{locale === "id" ? item.criterionId : item.criterionEn}</strong>
            </label>
            <p>{locale === "id" ? item.bandHintId : item.bandHintEn}</p>
          </li>
        ))}
      </ul>

      <div className="tka-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setShowOutline((v) => !v)}
        >
          {showOutline ? t("ielts.hideOutline") : t("ielts.showOutline")}
        </button>
      </div>
      {showOutline ? (
        <ol className="ielts-outline">
          {outline.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
      ) : null}
      <div className="tka-actions">
        <button
          type="button"
          className="btn-primary"
          disabled={saving || words < 40}
          onClick={() => {
            setSaving(true);
            void completeIeltsPractice({ setId: set.id, complete: true }).then(async (payload) => {
              setAward(payload);
              setSaving(false);
              await reload();
            });
          }}
        >
          {t("board.markComplete")}
        </button>
      </div>
      <BoardAwardNote
        points={award?.boardPoints}
        duplicate={award?.boardDuplicate}
        percent={award?.gradeScalePercent}
      />
    </div>
  );
}
