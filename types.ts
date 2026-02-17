export interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: number;
  completedAt?: number;
  scheduledDate: string; // ISO Date string YYYY-MM-DD
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  TASKS = 'TASKS',
  REVIEW = 'REVIEW',
}

export interface DailyStats {
  total: number;
  completed: number;
  completionRate: number;
}

export interface MotivationState {
  text: string;
  isLoading: boolean;
  lastFetched?: number;
}
