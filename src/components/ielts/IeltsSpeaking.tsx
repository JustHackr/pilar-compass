"use client";

import { useState } from "react";
import type { IeltsPracticeSet } from "@/data/ielts/types";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function IeltsSpeaking({ set }: { set: IeltsPracticeSet }) {
  const { t, locale } = useLocale();
  const task = set.speaking;
  const [open, setOpen] = useState(0);
  const [notes, setNotes] = useState("");

  if (!task) return null;
  const prompt = task.prompts[open];
  const tips = locale === "id" ? task.tipsId : task.tipsEn;

  return (
    <div>
      <p className="eyebrow">{t("ielts.part", { n: task.part })}</p>
      <div className="tka-actions">
        {task.prompts.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={i === open ? "btn-primary" : "btn-secondary"}
            onClick={() => setOpen(i)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <section className="tka-passage">
        <p className="tka-passage-label">{prompt.title}</p>
        <p>{prompt.cue}</p>
        {prompt.followUps.length ? (
          <>
            <p className="tka-passage-label">{t("ielts.followUps")}</p>
            <ul>
              {prompt.followUps.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      {task.part === 2 ? (
        <label className="ielts-draft">
          <span>{t("ielts.cueNotes")}</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
          />
        </label>
      ) : null}

      <h2 className="tka-section">{t("ielts.selfCheck")}</h2>
      <ul className="ielts-outline">
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
