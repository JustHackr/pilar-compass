"use client";

import { useEffect, useState } from "react";
import type { SatPracticeSet } from "@/data/sat/types";
import { gradeSatQuestion, scoreSatSet, type SatGiven } from "@/lib/sat/scoring";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { completeSatPractice, type BoardAwardPayload } from "@/lib/leaderboard/client";
import { BoardAwardNote } from "@/components/leaderboard/GradeScaleNote";
import { useTkaMe } from "@/components/tka/TkaGate";

export function SatQuiz({ set }: { set: SatPracticeSet }) {
  const { t, locale } = useLocale();
  const { reload } = useTkaMe();
  const questions = set.questions;
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"ask" | "feedback" | "done">("ask");
  const [answers, setAnswers] = useState<Record<string, SatGiven>>({});
  const [award, setAward] = useState<BoardAwardPayload | null>(null);
  const question = questions[index];

  useEffect(() => {
    if (phase !== "done") return;
    let cancelled = false;
    void completeSatPractice({ setId: set.id, answers }).then(async (payload) => {
      if (cancelled) return;
      setAward(payload);
      await reload();
    });
    return () => {
      cancelled = true;
    };
  }, [answers, phase, reload, set.id]);

  if (!question && phase !== "done") return null;

  function currentAnswer(): SatGiven {
    if (!question) return null;
    if (question.type === "mcq") return choice;
    return text.trim();
  }

  function onCheck() {
    if (!question) return;
    const value = currentAnswer();
    if (value === null || value === "") return;
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    setPhase("feedback");
  }

  function onNext() {
    if (index >= questions.length - 1) {
      setPhase("done");
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
    setText("");
    setPhase("ask");
  }

  if (phase === "done") {
    const result = scoreSatSet(questions, answers);
    return (
      <div>
        <h2>{t("sat.finished")}</h2>
        <p className="lede">
          {t("sat.score", {
            score: result.scorePercent,
            correct: result.correct,
            total: result.total,
          })}
        </p>
        <BoardAwardNote
          points={award?.boardPoints}
          duplicate={award?.boardDuplicate}
          percent={award?.gradeScalePercent}
        />
        <ol className="ielts-review">
          {questions.map((q) => {
            const ok = gradeSatQuestion(q, answers[q.id]);
            return (
              <li key={q.id}>
                <p>
                  <strong>{q.stem}</strong>
                </p>
                <p className={ok ? "tka-ok" : "field-error"}>
                  {ok ? t("sat.correct") : t("sat.wrong")}
                </p>
                <p>
                  {t("sat.answerKey")}:{" "}
                  {q.type === "mcq" && q.choices ? q.choices[Number(q.answer)] : String(q.answer)}
                </p>
                <p>{locale === "id" ? q.explanationId : q.explanationEn}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const checked = phase === "feedback";
  const ok = checked ? gradeSatQuestion(question, answers[question.id]) : false;
  const given = currentAnswer();

  return (
    <div>
      {question.passage ? (
        <section className="tka-passage">
          <p className="tka-passage-label">{t("sat.passage")}</p>
          <p>{question.passage}</p>
        </section>
      ) : null}

      <div className="tka-lesson-bar">
        <span>{t("sat.progress", { n: index + 1, total: questions.length })}</span>
      </div>
      <p className="tka-stem">{question.stem}</p>

      {question.type === "mcq" && question.choices ? (
        <ul className="tka-choices">
          {question.choices.map((c, i) => (
            <li key={c}>
              <button
                type="button"
                className={choice === i ? "tka-choice tka-choice-on" : "tka-choice"}
                onClick={() => phase === "ask" && setChoice(i)}
                disabled={phase !== "ask"}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                {c}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <label className="ielts-gap">
          <span>{t("sat.yourAnswer")}</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={phase !== "ask"}
          />
        </label>
      )}

      {checked ? (
        <aside className="tka-hint-box">
          <strong>{ok ? t("sat.correct") : t("sat.wrong")}</strong>
          <p>
            {t("sat.answerKey")}:{" "}
            {question.type === "mcq" && question.choices
              ? question.choices[Number(question.answer)]
              : String(question.answer)}
          </p>
          <p>{locale === "id" ? question.explanationId : question.explanationEn}</p>
        </aside>
      ) : null}

      {phase === "ask" ? (
        <button
          className="btn-primary"
          type="button"
          onClick={onCheck}
          disabled={given === null || given === ""}
        >
          {t("sat.check")}
        </button>
      ) : (
        <button className="btn-primary" type="button" onClick={onNext}>
          {index >= questions.length - 1 ? t("sat.finish") : t("sat.next")}
        </button>
      )}
    </div>
  );
}
