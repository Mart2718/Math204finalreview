export enum Chapter {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
  SIX = 6,
  SEVEN = 7,
  EIGHT = 8,
}

export interface Problem {
  id: string;
  chapter: Chapter;
  number: string; // string to handle "12a" etc if needed, primarily keeping it numeric in string form
  question: string;
  imageDescription?: string; // Description of the image from the source PDF
  hasImage: boolean;
  visualId?: string; // ID to map to a specific custom visual component
  choices?: string[]; // For multiple choice questions
  subQuestions?: { label: string; text: string }[]; // For a) b) c) parts
}