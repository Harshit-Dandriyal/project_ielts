import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

import type {
  Question,
  QuestionGroup,
  Passage,
  Test,
} from "../types";

export function useReadingTest(testId: string) {
  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadTest() {
      const supabase = createClient();

      if (!testId) {
        setError("Test ID is missing from the URL.");
        setLoading(false);
        return;
      }

      // 1. Get test
      const { data: testData, error: testError } = await supabase
        .from("tests")
        .select("id, title")
        .eq("id", testId)
        .single();

      if (testError) {
        setError(testError.message);
        setLoading(false);
        return;
      }

      // 2. Get passages
      const { data: passagesData, error: passagesError } =
        await supabase
          .from("passages")
          .select("id, title, content, passage_order")
          .eq("test_id", testData.id)
          .order("passage_order", { ascending: true });

      if (passagesError) {
        setError(passagesError.message);
        setLoading(false);
        return;
      }

      const passagesWithGroups: Passage[] = [];

      // 3. Get groups + paragraphs
      for (const passage of passagesData ?? []) {
        const { data: groupsData, error: groupsError } =
          await supabase
            .from("question_groups")
            .select(`
              id,
              title,
              instructions,
              question_type,
              question_start,
              question_end,
              group_order,
              group_options
            `)
            .eq("passage_id", passage.id)
            .order("group_order", { ascending: true });

        if (groupsError) {
          setError(groupsError.message);
          setLoading(false);
          return;
        }

        const { data: paragraphsData, error: paragraphsError } =
          await supabase
            .from("passage_paragraphs")
            .select(`
              id,
              paragraph_order,
              paragraph_label,
              paragraph_text
            `)
            .eq("passage_id", passage.id)
            .order("paragraph_order", { ascending: true });

        if (paragraphsError) {
          setError(paragraphsError.message);
          setLoading(false);
          return;
        }

        const groupsWithQuestions: QuestionGroup[] = [];

        // 4. Get questions
        for (const group of groupsData ?? []) {
          const { data: questionsData, error: questionsError } =
            await supabase
              .from("questions")
              .select(`
                id,
                question_text,
                question_type,
                difficulty,
                group_id,
                correct_answer,
                target_label
              `)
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
                .select(`
                  id,
                  option_key,
                  option_text,
                  is_correct,
                  option_order
                `)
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
          paragraphs: paragraphsData ?? [],
          question_groups: groupsWithQuestions,
        });
      }

      setTest({
        ...testData,
        passages: passagesWithGroups,
      });

      setLoading(false);
    }

    loadTest();
  }, [testId]);

  return {
    test,
    loading,
    error,
  };
}