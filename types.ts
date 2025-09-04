
export interface GeneratedContent {
  titles: string[];
  description: string;
  tags: string[];
}

export interface HistoryItem {
  id: string;
  topic: string;
  content: GeneratedContent;
}
