"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import QuestionRenderer from "@/components/reading/QuestionRenderer";
import { useReadingTimer } from "./hooks/useReadingTimer";
import type {
  Question,
  QuestionGroup,
  Passage,
  PassageParagraph,
  QuestionResult,
  Test,
} from "./types";

import { getReadingBand } from "./readingBand";
import { useReadingTest } from "./hooks/useReadingTest";

export default function ReadingTestPage() {
  const params = useParams<{ testId: string }>();
  const { test, loading, error } = useReadingTest(params.testId);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const timeLeft = useReadingTimer(
    submitted,
    () => setSubmitted(true),
    loading
  );
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [questionResults, setQuestionResults] = useState<
    QuestionResult[]
  >([]);

  function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
  
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  function handleAnswer(questionId: string, answer: string) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer,
    }));
  }
  
  function handleSubmit() {
    const answeredCount = Object.values(answers).filter(
      (answer) => answer.trim() !== ""
    ).length;
  
    const confirmed = window.confirm(
      `You have answered ${answeredCount} questions.\n\nAre you sure you want to submit the test?`
    );
  
    if (!confirmed) return;
  
    let calculatedScore = 0;
    const results: QuestionResult[] = [];
  
    for (const passage of test?.passages ?? []) {
      for (const group of passage.question_groups) {
        for (const [index, question] of group.questions.entries()) {
          const userAnswer = answers[question.id]?.trim() ?? "";
  
          let isCorrect = false;
          let correctAnswer = "";
  
          /*
           * ============================
           * MULTIPLE CHOICE
           * ============================
           */
          if (question.question_type === "multiple_choice") {
            const correctOption = question.options.find(
              (option) => option.is_correct === true
            );
  
            correctAnswer = correctOption?.option_key ?? "";
  
            if (
              correctOption &&
              userAnswer.toUpperCase() ===
                correctOption.option_key.toUpperCase()
            ) {
              isCorrect = true;
            }
          }
  
          /*
           * ============================
           * TRUE / FALSE / NOT GIVEN
           * ============================
           */
          else if (
            question.question_type === "true_false_not_given"
          ) {
            correctAnswer =
              question.correct_answer?.trim() ?? "";
  
            if (
              correctAnswer &&
              userAnswer.toUpperCase() ===
                correctAnswer.toUpperCase()
            ) {
              isCorrect = true;
            }
          }
   /*
           * ============================
           * MATCHING HEADINGS
           * ============================
           */
          else if (
            question.question_type === "matching_headings"
          ) {
            correctAnswer =
              question.correct_answer?.trim().toUpperCase() ?? "";
          
            if (
              correctAnswer &&
              userAnswer.toUpperCase() === correctAnswer
            ) {
              isCorrect = true;
            }
          }
  
          /*
           * ============================
           * SHORT ANSWER
           * ============================
           */
          else if (
            question.question_type === "short_answer" ||
            question.question_type === "sentence_completion"
          ) {
            correctAnswer =
              question.correct_answer?.trim() ?? "";
          
            const normalize = (value: string) =>
              value
                .trim()
                .toLowerCase()
                .replace(/\s+/g, " ");
          
            if (
              correctAnswer &&
              normalize(userAnswer) ===
                normalize(correctAnswer)
            ) {
              isCorrect = true;
            }
          }
          /*
 * ============================
 * YES / NO / NOT GIVEN
 * ============================
 */
else if (
  question.question_type === "yes_no_not_given"
) {
  correctAnswer =
    question.correct_answer?.trim() ?? "";

  if (
    correctAnswer &&
    userAnswer.toUpperCase() ===
      correctAnswer.toUpperCase()
  ) {
    isCorrect = true;
  }
}

else if (
  question.question_type ===
  "matching_information"
) {
  correctAnswer =
    question.correct_answer?.trim().toUpperCase() ?? "";

  if (
    correctAnswer &&
    userAnswer.toUpperCase() ===
      correctAnswer
  ) {
    isCorrect = true;
  }
}
  
          if (isCorrect) {
            calculatedScore++;
          }
  
          results.push({
            questionId: question.id,
            questionNumber: group.question_start + index,
            questionText: question.question_text,
            userAnswer,
            correctAnswer,
            isCorrect,
          });
        }
      }
    }
  
    setScore(calculatedScore);
    setQuestionResults(results);
    setSubmitted(true);
  }
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading reading test...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>
          <h1 className="text-xl font-bold">Database Error</h1>
          <p>{error}</p>
        </div>
      </div>
    );
  }

if (!test) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Test not found.
    </div>
  );
}

const totalQuestions = test.passages.reduce(
  (total, passage) =>
    total +
    passage.question_groups.reduce(
      (groupTotal, group) => groupTotal + group.questions.length,
      0
    ),
  0
);
const allQuestions = test.passages.flatMap((passage) =>
    passage.question_groups.flatMap((group) =>
      group.questions.map((question, index) => ({
        question,
        number: group.question_start + index,
      }))
    )
  );
  


const answeredQuestions = Object.values(answers).filter(
  (answer) => answer.trim() !== ""
).length;
if (submitted) {
  const readingBand = getReadingBand(score);
  const correctCount = questionResults.filter(
    (result) => result.isCorrect
  ).length;

  const incorrectCount = questionResults.filter(
    (result) =>
      !result.isCorrect && result.userAnswer.trim() !== ""
  ).length;

  const unansweredCount = questionResults.filter(
    (result) => result.userAnswer.trim() === ""
  ).length;

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* ================= RESULT HEADER ================= */}

        <div className="bg-white border rounded-xl shadow-sm p-8 mb-6">
          <h1 className="text-3xl font-bold mb-2">
            IELTS Reading Result
          </h1>

          <p className="text-gray-500 mb-8">
            {test.title}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/* Score */}
            <div className="border rounded-lg p-5">
              <p className="text-sm text-gray-500 mb-2">
                Raw Score
              </p>

              <p className="text-3xl font-bold">
                {score}/{totalQuestions}
              </p>
            </div>
            <div className="border rounded-lg p-5">
  <p className="text-sm text-gray-500 mb-2">
    IELTS Reading Band
  </p>

  <p className="text-3xl font-bold">
    {readingBand.toFixed(1)}
  </p>
</div>
            {/* Correct */}
            <div className="border rounded-lg p-5">
              <p className="text-sm text-gray-500 mb-2">
                Correct
              </p>

              <p className="text-3xl font-bold text-green-600">
                {correctCount}
              </p>
            </div>

            {/* Incorrect */}
            <div className="border rounded-lg p-5">
              <p className="text-sm text-gray-500 mb-2">
                Incorrect
              </p>

              <p className="text-3xl font-bold text-red-600">
                {incorrectCount}
              </p>
            </div>

            {/* Unanswered */}
            <div className="border rounded-lg p-5">
              <p className="text-sm text-gray-500 mb-2">
                Unanswered
              </p>

              <p className="text-3xl font-bold text-gray-600">
                {unansweredCount}
              </p>
            </div>

          </div>
        </div>

        {/* ================= QUESTION REVIEW ================= */}

        <div className="bg-white border rounded-xl shadow-sm p-8">

          <h2 className="text-xl font-bold mb-6">
            Question Review
          </h2>

          <div className="space-y-4">

            {questionResults.map((result) => (
              <div
                key={result.questionId}
                className={`border rounded-lg p-5 ${
                  result.isCorrect
                    ? "border-green-200 bg-green-50/30"
                    : "border-red-200 bg-red-50/30"
                }`}
              >

                {/* Question heading */}

                <div className="flex items-start justify-between gap-4 mb-4">

                  <div className="flex gap-3">

                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                        result.isCorrect
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {result.questionNumber}
                    </span>

                    <p className="font-medium leading-6">
                      {result.questionText}
                    </p>

                  </div>

                  <span
                    className={`shrink-0 text-sm font-semibold ${
                      result.isCorrect
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {result.isCorrect
                      ? "✓ Correct"
                      : result.userAnswer
                      ? "✗ Incorrect"
                      : "— Unanswered"}
                  </span>

                </div>

                {/* Answers */}

                <div className="ml-11 space-y-2 text-sm">

                  <div>
                    <span className="font-semibold">
                      Your answer:
                    </span>{" "}
                    <span
                      className={
                        result.isCorrect
                          ? "text-green-700"
                          : "text-red-700"
                      }
                    >
                      {result.userAnswer || "Not answered"}
                    </span>
                  </div>

                  <div>
                    <span className="font-semibold">
                      Correct answer:
                    </span>{" "}
                    <span className="text-gray-800">
                      {result.correctAnswer || "—"}
                    </span>
                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </main>
  );
}
  return (
    <main className="h-screen bg-white flex flex-col overflow-hidden">

      {/* ================= HEADER ================= */}

      <header className="border-b shrink-0 bg-white">

  {/* ================= TOP HEADER ================= */}

  <div className="h-14 flex items-center justify-between px-6">

    <div>
      <h1 className="font-semibold text-lg">
        IELTS Reading
      </h1>

      <p className="text-xs text-gray-500">
        {test.title}
      </p>
    </div>

    <div className="flex items-center gap-6">

      <div className="text-sm text-gray-600">
        {answeredQuestions} / {totalQuestions} answered
      </div>

      <div
        className={`text-sm font-semibold ${
          timeLeft <= 300
            ? "text-red-600"
            : "text-gray-800"
        }`}
      >
        {formatTime(timeLeft)}
      </div>

      <button
        onClick={handleSubmit}
        className="
          bg-green-700
          text-white
          px-5
          py-2
          rounded-md
          text-sm
          font-medium
          hover:bg-green-800
        "
      >
        Submit
      </button>

    </div>

  </div>


  {/* ================= QUESTION NAVIGATION ================= */}

  <div className="border-t bg-gray-50 px-6 py-2">

    <div className="flex items-center gap-2 overflow-x-auto">

      {allQuestions.map(({ question, number }) => {

        const isAnswered =
          (answers[question.id] ?? "").trim() !== "";

        const isCurrent =
          currentQuestionNumber === number;

        return (
          <button
            key={question.id}
            onClick={() => {

              setCurrentQuestionNumber(number);

              document
                .getElementById(`question-${question.id}`)
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });

            }}
            className={`
              min-w-[34px]
              h-[32px]
              px-2
              rounded
              border
              text-sm
              font-medium
              transition

              ${
                isCurrent
                  ? "bg-gray-800 text-white border-gray-800"
                  : isAnswered
                  ? "bg-green-100 text-green-800 border-green-400"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }
            `}
          >
            {number}
          </button>
        );

      })}

    </div>

  </div>

</header>


      {/* ================= MAIN TWO PANEL AREA ================= */}

      <div className="flex flex-1 min-h-0">

        {/* ================= LEFT: PASSAGE ================= */}

        <section
          className="
            w-1/2
            border-r
            overflow-y-auto
            px-8
            py-6
          "
        >

          {test.passages.map((passage) => (
            <article key={passage.id}>

              <div className="mb-5">

                <p className="text-sm text-gray-500 mb-1">
                  Part {passage.passage_order}
                </p>

                <h2 className="text-2xl font-bold">
                  {passage.title}
                </h2>

              </div>

              <div className="text-[15px] leading-7 text-gray-800">

              {passage.paragraphs.map((paragraph) => (
  <div
    key={paragraph.id}
    className="mb-5"
  >
    {paragraph.paragraph_label && (
      <div className="mb-1 font-bold">
        {paragraph.paragraph_label}
      </div>
    )}

    <p>
      {paragraph.paragraph_text}
    </p>
  </div>
))}

              </div>

            </article>
          ))}

        </section>


        {/* ================= RIGHT: QUESTIONS ================= */}

        <section
          className="
            w-1/2
            overflow-y-auto
            px-8
            py-6
            bg-gray-50
          "
        >

          {test.passages.map((passage) => (

            <div key={passage.id}>

              {passage.question_groups.map((group) => (

                <section
                  key={group.id}
                  className="
                    bg-white
                    border
                    rounded-lg
                    mb-6
                    p-6
                  "
                >

                  {/* Group heading */}

                  <div className="mb-6">
  <h2 className="text-lg font-bold">
    Questions {group.question_start}–
    {group.question_end}
  </h2>

  {group.instructions && (
    <p className="mt-2 text-sm text-gray-700">
      {group.instructions}
    </p>
  )}

{group.question_type === "matching_headings" &&
  group.group_options &&
  group.group_options.length > 0 && (
    <div className="mt-5">
      <div className="border border-gray-300 rounded-sm overflow-hidden">

        <div className="bg-gray-100 px-4 py-3 text-sm font-medium">
          List of Headings
        </div>

        {group.group_options.map((option) => (
          <div
            key={option.key}
            className="
              grid
              grid-cols-[55px_1fr]
              border-t
              border-gray-200
              px-4
              py-3
              text-sm
            "
          >
            <span className="font-semibold">
              {option.key}.
            </span>

            <span>
              {option.text}
            </span>
          </div>
        ))}

      </div>
    </div>
  )}
</div>


                  {/* Questions */}

                {/* ================= QUESTIONS ================= */}

<div className="space-y-8">

{group.questions.map((question, index) => {
  const questionNumber =
    group.question_start + index;

  const currentAnswer =
    answers[question.id] ?? "";

  const isMatchingHeadings =
    question.question_type ===
    "matching_headings";

  return (
    <div
      key={question.id}
      id={`question-${question.id}`}
      className="
        pb-7
        border-b
        last:border-b-0
        scroll-mt-4
      "
    >
      <div className="flex gap-3">

        {/* Question number */}

        <span className="font-bold shrink-0">
          {questionNumber}.
        </span>

        {/* Question content */}

        <div className="flex-1">

          {/* ================= MATCHING HEADINGS ================= */}

          {isMatchingHeadings ? (
       <QuestionRenderer
       question={question}
       group={group}
       passage={passage}
       currentAnswer={currentAnswer}
       onAnswer={handleAnswer}
     />
          ) : (
            <>
              {/* Normal question text */}

              <p className="font-medium leading-6">
                {question.question_text}
              </p>

              {/* Answer UI */}

              <QuestionRenderer
  question={question}
  group={group}
  passage={passage}
  currentAnswer={currentAnswer}
  onAnswer={handleAnswer}
/>
            </>
          )}

        </div>
      </div>
    </div>
  );
})}

</div>

                </section>

              ))}

            </div>

          ))}

        </section>

      </div>

    </main>
  );
}