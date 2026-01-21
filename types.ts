
export interface LessonPart {
  explanation: string;
  humor: string;
  imagePrompt: string;
  imageUrl?: string;
}

export interface FullLesson {
  topic: string;
  hook: string;
  parts: LessonPart[];
  summary: string;
}
