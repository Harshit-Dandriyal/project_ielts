export type Option = {
    id: string;
    option_key: string;
    option_text: string;
    is_correct: boolean;
    option_order: number;
  };
  
  export type Question = {
    id: string;
    question_text: string;
    question_type: string;
    difficulty: string;
    group_id: string | null;
    correct_answer: string | null;
    target_label: string | null;
    options: Option[];
  };
  
  export type QuestionResult = {
    questionId: string;
    questionNumber: number;
    questionText: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  };
  
  export type GroupOption = {
    key: string;
    text: string;
  };
  
  export type QuestionGroup = {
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
  
  export type PassageParagraph = {
    id: string;
    paragraph_order: number;
    paragraph_label: string | null;
    paragraph_text: string;
  };
  
  export type Passage = {
    id: string;
    title: string;
    content: string;
    passage_order: number;
    paragraphs: PassageParagraph[];
    question_groups: QuestionGroup[];
  };
  
  export type Test = {
    id: string;
    title: string;
    passages: Passage[];
  };