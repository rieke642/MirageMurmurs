export interface Dream {
  dreamId?: string;
  title: string
  date: string;
  description: string;
  scales: {
    positiveNegative: number;
    creativeBoring: number;
    emotionalDry: number;
  };
  interpretation: string;
  dreamImage?: string;
  createdAt: Date;
  year: number | null;
  month: string | null;
  userId: string;
}
