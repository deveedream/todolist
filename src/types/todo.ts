export type Priority = 'high' | 'medium' | 'low';

export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}

export const priorityColors: Record<Priority, string> = {
  high: 'bg-red-500',
  medium: 'bg-orange-500',
  low: 'bg-green-500',
};

export const priorityLabels: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};