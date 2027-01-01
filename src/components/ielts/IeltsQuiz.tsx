"use client";

import { useEffect, useMemo, useState } from "react";
import type { IeltsPracticeSet, IeltsQuestion } from "@/data/ielts/types";
import { gradeIeltsQuestion, scoreIeltsSet, type IeltsGiven } from "@/lib/ielts/scoring";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { completeIeltsPractice, type BoardAwardPayload } from "@/lib/leaderboard/client";
import { BoardAwardNote } from "@/components/leaderboard/GradeScaleNote";
import { useTkaMe } from "@/components/tka/TkaGate";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"] as const;
const YNNG = ["YES", "NO", "NOT GIVEN"] as const;

function labelsFor(question: IeltsQuestion): readonly string[] | null {
  if (question.type === "tfng") return TFNG;
  if (question.type === "ynng") return YNNG;
  return null;
}

export function IeltsQuiz({ set }: { set: IeltsPracticeSet }) {
  const { t, locale } = useLocale();
  const { reload } = useTkaMe();
  const questions = set.questions ?? [];
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"ask" | "feedback" | "done">("ask");
  const [answers, setAnswers] = useState<Record<string, IeltsGiven>>({});
  const [award, setAward] = useState<BoardAwardPayload | null>(null);
  const question = questions[index];

  useEffect(() => {
    if (phase !== "done") return;
    let cancelled = false;
    void completeIeltsPractice({ setId: set.id, answers }).then(async (payload) => {
      if (cancelled) return;
      setAward(payload);
      await reload();
    });
    return () => {
      cancelled = true;
    };
  }, [answers, phase, reload, set.id]);

  const given: IeltsGiven = useMemo(() => {
    if (!question) return null;
    if (question.type === "mcq") return choice;
    return text;
  }, [choice, question, text]);

  if (!question && phase !== "done") return null;

  function currentAnswer(): IeltsGiven {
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
    const result = scoreIeltsSet(questions, answers);
    return (
      <div>
        <h2>{t("ielts.finished")}</h2>
        <p className="lede">
          {t("ielts.score", {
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
            const ok = gradeIeltsQuestion(q, answers[q.id]);
            return (
              <li key={q.id}>
                <p>
                  <strong>{q.stem}</strong>
                </p>
                <p className={ok ? "tka-ok" : "field-error"}>
                  {ok ? t("ielts.correct") : t("ielts.wrong")}
                </p>
                <p>
                  {t("ielts.answerKey")}:{" "}
                  {q.type === "mcq" && q.choices
                    ? q.choices[Number(q.answer)]
                    : String(q.answer)}
                </p>
                <p>{locale === "id" ? q.explanationId : q.explanationEn}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const labels = labelsFor(question);
  const checked = phase === "feedback";
  const ok = checked ? gradeIeltsQuestion(question, answers[question.id]) : false;

  return (
    <div>
      {set.passage ? (
        <section className="tka-passage">
          <p className="tka-passage-label">{t("ielts.passage")}</p>
          <h2 className="tka-passage-title">{set.passage.title}</h2>
          {set.passage.body.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ) : null}

      {set.transcript ? (
        <section className="tka-passage">
          <p className="tka-passage-label">{t("ielts.transcript")}</p>
          <h2 className="tka-passage-title">{set.transcript.title}</h2>
          <p className="tka-passage-note">{t("ielts.transcriptNote")}</p>
          {set.transcript.body.split("\n").map((line, i) => (
            <p key={`${i}-${line}`}>{line}</p>
          ))}
        </section>
      ) : null}

      <div className="tka-lesson-bar">
        <span>
          {t("ielts.progress", { n: index + 1, total: questions.length })}
        </span>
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
      ) : null}

      {labels ? (
        <ul className="tka-choices">
          {labels.map((label) => (
            <li key={label}>
              <button
                type="button"
                className={text === label ? "tka-choice tka-choice-on" : "tka-choice"}
                onClick={() => phase === "ask" && setText(label)}
                disabled={phase !== "ask"}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {question.type === "short" || question.type === "completion" ? (
        <label className="ielts-gap">
          <span>{t("ielts.yourAnswer")}</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={phase !== "ask"}
          />
        </label>
      ) : null}

      {checked ? (
        <aside className="tka-hint-box">
          <strong>{ok ? t("ielts.correct") : t("ielts.wrong")}</strong>
          <p>
            {t("ielts.answerKey")}:{" "}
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
          {t("ielts.check")}
        </button>
      ) : (
        <button className="btn-primary" type="button" onClick={onNext}>
          {index >= questions.length - 1 ? t("ielts.finish") : t("ielts.next")}
        </button>
      )}
    </div>
  );
}
