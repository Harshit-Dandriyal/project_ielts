"use client";

type Option = {
  id: string;
  option_key: string;
  option_text: string;
  is_correct: boolean;
  option_order: number;
};

type GroupOption = {
  key: string;
  text: string;
};

type Question = {
  id: string;
  question_text: string;
  question_type: string;
  difficulty: string;
  group_id: string | null;
  correct_answer: string | null;
  target_label: string | null;
  options: Option[];
};

type QuestionGroup = {
  id: string;
  title: string;
  instructions: string | null;
  question_type: string;
  question_start: number;
  question_end: number;
  group_order: number;
  group_options: GroupOption[] | null;
  questions: Question[];
};
type PassageParagraph = {
  id: string;
  paragraph_order: number;
  paragraph_label: string | null;
  paragraph_text: string;
};
type Props = {
  question: Question;
  group: QuestionGroup;
  passage: {
    paragraphs: PassageParagraph[];
  };
  currentAnswer: string;
  onAnswer: (
    questionId: string,
    answer: string
  ) => void;
};

export default function QuestionRenderer({
  question,
  group,
  passage,
  currentAnswer,
  onAnswer,
}: Props) {
  /*
   * ============================
   * MATCHING HEADINGS
   * ============================
   */

  if (question.question_type === "matching_headings") {
    return (
      <div className="flex items-center gap-3 text-sm">
        <select
          value={currentAnswer}
          onChange={(event) =>
            onAnswer(
              question.id,
              event.target.value
            )
          }
          className="
            h-9
            min-w-[90px]
            rounded-md
            border
            border-gray-300
            bg-white
            px-3
            text-sm
            cursor-pointer
            focus:border-blue-500
            focus:outline-none
            focus:ring-1
            focus:ring-blue-500
          "
        >
          <option value="">
            Select
          </option>

          {group.group_options?.map(
            (heading) => (
              <option
                key={heading.key}
                value={heading.key}
              >
                {heading.key}
              </option>
            )
          )}
        </select>

        <span className="font-medium">
          {question.target_label}
        </span>
      </div>
    );
  }

  /*
   * ============================
   * MULTIPLE CHOICE
   * ============================
   */

  if (
    question.question_type ===
    "multiple_choice"
  ) {
    return (
      <div className="mt-4 space-y-3">
        {question.options.map((option) => (
          <label
            key={option.id}
            className="
              flex
              items-start
              gap-3
              p-3
              border
              rounded-md
              cursor-pointer
              hover:bg-gray-50
            "
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.option_key}
              checked={
                currentAnswer ===
                option.option_key
              }
              onChange={() =>
                onAnswer(
                  question.id,
                  option.option_key
                )
              }
              className="mt-1"
            />

            <span>
              <strong>
                {option.option_key}.
              </strong>{" "}
              {option.option_text}
            </span>
          </label>
        ))}
      </div>
    );
  }

  /*
   * ============================
   * TRUE / FALSE / NOT GIVEN
   * ============================
   */

  if (
    question.question_type ===
    "true_false_not_given"
  ) {
    return (
      <div className="mt-4 flex flex-wrap gap-3">
        {[
          "TRUE",
          "FALSE",
          "NOT GIVEN",
        ].map((option) => (
          <label
            key={option}
            className={`
              px-5
              py-2
              border
              rounded-md
              cursor-pointer
              text-sm
              ${
                currentAnswer === option
                  ? "bg-gray-200 border-gray-500"
                  : "hover:bg-gray-50"
              }
            `}
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option}
              checked={
                currentAnswer === option
              }
              onChange={() =>
                onAnswer(
                  question.id,
                  option
                )
              }
              className="mr-2"
            />

            {option}
          </label>
        ))}
      </div>
    );
  }

  /*
   * ============================
   * YES / NO / NOT GIVEN
   * ============================
   */

  if (
    question.question_type ===
    "yes_no_not_given"
  ) {
    return (
      <div className="mt-4 flex flex-wrap gap-3">
        {[
          "YES",
          "NO",
          "NOT GIVEN",
        ].map((option) => (
          <label
            key={option}
            className={`
              px-5
              py-2
              border
              rounded-md
              cursor-pointer
              text-sm
              ${
                currentAnswer === option
                  ? "bg-gray-200 border-gray-500"
                  : "hover:bg-gray-50"
              }
            `}
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option}
              checked={
                currentAnswer === option
              }
              onChange={() =>
                onAnswer(
                  question.id,
                  option
                )
              }
              className="mr-2"
            />

            {option}
          </label>
        ))}
      </div>
    );
  }

  /*
   * ============================
   * TEXT INPUT
   * ============================
   */

  if (
    question.question_type ===
      "short_answer" ||
    question.question_type ===
      "sentence_completion"
  ) {
    return (
      <div className="mt-4">
        <input
          type="text"
          value={currentAnswer}
          onChange={(event) =>
            onAnswer(
              question.id,
              event.target.value
            )
          }
          className="
            w-full
            max-w-md
            border
            rounded-md
            px-3
            py-2
            outline-none
            focus:ring-2
            focus:ring-blue-500
          "
          placeholder="Type your answer"
        />
      </div>
    );
  }
  /*
 * ============================
 * MATCHING INFORMATION
 * ============================
 */


if (
  question.question_type ===
  "matching_information"
) {
  const paragraphOptions =
    passage.paragraphs.filter(
      (paragraph) =>
        paragraph.paragraph_label
    );

  return (
    <div className="mt-4">
      <select
        value={currentAnswer}
        onChange={(event) =>
          onAnswer(
            question.id,
            event.target.value
          )
        }
        className="
          h-9
          min-w-[130px]
          rounded-md
          border
          border-gray-300
          bg-white
          px-3
          text-sm
          cursor-pointer
          focus:border-blue-500
          focus:outline-none
          focus:ring-1
          focus:ring-blue-500
        "
      >
        <option value="">
          Select paragraph
        </option>

        {paragraphOptions.map((paragraph) => (
          <option
            key={paragraph.id}
            value={paragraph.paragraph_label ?? ""}
          >
            {paragraph.paragraph_label}
          </option>
        ))}
      </select>
    </div>
  );
}

  return (
    <div className="mt-4 text-sm text-red-600">
      Unsupported question type:{" "}
      {question.question_type}
    </div>
  );
}