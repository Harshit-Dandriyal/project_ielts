"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

type Option = {
  id: string;
  option_key: string;
  option_text: string;
  is_correct: boolean;
  option_order: number;
};

type Question = {
  id: string;
  question_text: string;
  question_type: string;
  difficulty: string | null;
  group_id: string | null;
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
  questions: Question[];
};

type Passage = {
  id: string;
  title: string;
  content: string;
  passage_order: number;
  question_groups: QuestionGroup[];
};

type Test = {
  id: string;
  title: string;
  passages: Passage[];
};

export default function TestDatabasePage() {
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadTests() {
      const supabase = createClient();

      // 1. Get tests
      const { data: testsData, error: testsError } = await supabase
        .from("tests")
        .select("id, title")
        .order("created_at", { ascending: true });

      if (testsError) {
        setError(testsError.message);
        setLoading(false);
        return;
      }

      const testsWithPassages: Test[] = [];

      // 2. Get passages
      for (const test of testsData ?? []) {
        const { data: passagesData, error: passagesError } =
          await supabase
            .from("passages")
            .select("id, title, content, passage_order")
            .eq("test_id", test.id)
            .order("passage_order", { ascending: true });

        if (passagesError) {
          setError(passagesError.message);
          setLoading(false);
          return;
        }

        const passagesWithGroups: Passage[] = [];

        // 3. Get question groups
        for (const passage of passagesData ?? []) {
          const { data: groupsData, error: groupsError } =
            await supabase
              .from("question_groups")
              .select(
                `
                id,
                title,
                instructions,
                question_type,
                question_start,
                question_end,
                group_order
              `
              )
              .eq("passage_id", passage.id)
              .order("group_order", { ascending: true });

          if (groupsError) {
            setError(groupsError.message);
            setLoading(false);
            return;
          }

          const groupsWithQuestions: QuestionGroup[] = [];

          // 4. Get questions for each group
          for (const group of groupsData ?? []) {
            const { data: questionsData, error: questionsError } =
              await supabase
                .from("questions")
                .select(
                  `
                  id,
                  question_text,
                  question_type,
                  difficulty,
                  group_id
                `
                )
                .eq("group_id", group.id)
                .order("created_at", { ascending: true });

            if (questionsError) {
              setError(questionsError.message);
              setLoading(false);
              return;
            }

            const questionsWithOptions: Question[] = [];

            // 5. Get options
            for (const question of questionsData ?? []) {
              const { data: optionsData, error: optionsError } =
                await supabase
                  .from("question_options")
                  .select(
                    `
                    id,
                    option_key,
                    option_text,
                    is_correct,
                    option_order
                  `
                  )
                  .eq("question_id", question.id)
                  .order("option_order", { ascending: true });

              if (optionsError) {
                setError(optionsError.message);
                setLoading(false);
                return;
              }

              questionsWithOptions.push({
                ...question,
                options: optionsData ?? [],
              });
            }

            groupsWithQuestions.push({
              ...group,
              questions: questionsWithOptions,
            });
          }

          passagesWithGroups.push({
            ...passage,
            question_groups: groupsWithQuestions,
          });
        }

        testsWithPassages.push({
          ...test,
          passages: passagesWithGroups,
        });
      }

      setTests(testsWithPassages);
      setLoading(false);
    }

    loadTests();
  }, []);

  if (loading) {
    return <main style={{ padding: 30 }}>Loading tests...</main>;
  }

  if (error) {
    return (
      <main style={{ padding: 30 }}>
        <h1>Database Error</h1>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main
      style={{
        padding: 30,
        fontFamily: "Arial, sans-serif",
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      <h1>IELTS Test Database</h1>

      <p>
        <strong>Tests found:</strong> {tests.length}
      </p>

      {tests.map((test) => (
        <section key={test.id}>
          <hr />

          <h2>{test.title}</h2>

          <p>
            <strong>Test ID:</strong> {test.id}
          </p>

          {test.passages.map((passage) => (
            <article key={passage.id}>
              <h2>
                Passage {passage.passage_order}: {passage.title}
              </h2>

              <div
                style={{
                  background: "#f5f5f5",
                  padding: 20,
                  borderRadius: 8,
                  lineHeight: 1.7,
                }}
              >
                {passage.content}
              </div>

              <h3>Question Groups</h3>

              {passage.question_groups.length === 0 && (
                <p>No question groups found.</p>
              )}

              {passage.question_groups.map((group) => (
                <section
                  key={group.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    padding: 20,
                    marginBottom: 20,
                  }}
                >
                  <h3>
                    Questions {group.question_start}–
                    {group.question_end}
                  </h3>

                  <p>
                    <strong>Type:</strong> {group.question_type}
                  </p>

                  {group.instructions && (
                    <p>
                      <strong>Instructions:</strong>{" "}
                      {group.instructions}
                    </p>
                  )}

                  <hr />

                  {group.questions.map((question, index) => (
                    <div
                      key={question.id}
                      style={{
                        marginBottom: 25,
                        paddingBottom: 20,
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      <h4>
                        Question {group.question_start + index}
                      </h4>

                      <p>
                        <strong>{question.question_text}</strong>
                      </p>

                      <p>
                        Type: {question.question_type}
                      </p>

                      <p>
                        Difficulty:{" "}
                        {question.difficulty ?? "Not specified"}
                      </p>

                      {question.options.length > 0 && (
                        <div style={{ marginLeft: 20 }}>
                          <strong>Options:</strong>

                          {question.options.map((option) => (
                            <div key={option.id}>
                              {option.option_key}.{" "}
                              {option.option_text}
                              {" "}
                              <small>
                                {option.is_correct
                                  ? "✓ CORRECT"
                                  : ""}
                              </small>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              ))}
            </article>
          ))}
        </section>
      ))}
    </main>
  );
}