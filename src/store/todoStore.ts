import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Todo, Priority, FilterType, TodoStats } from '@/types/todo';

interface TodoState {
  todos: Todo[];
  filter: FilterType;
  addTodo: (title: string, priority: Priority, dueDate?: string, description?: string) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  setFilter: (filter: FilterType) => void;
  getStats: () => TodoStats;
  getFilteredTodos: () => Todo[];
}

const generateId = () => crypto.randomUUID();

export const useTodoStore = create<TodoState>()(
  persist(
    (set, get) => ({
      todos: [],
      filter: 'all',

      addTodo: (title, priority, dueDate, description) => {
        const now = new Date().toISOString();
        const newTodo: Todo = {
          id: generateId(),
          title,
          description,
          priority,
          completed: false,
          dueDate,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ todos: [newTodo, ...state.todos] }));
      },

      updateTodo: (id, updates) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
              : todo
          ),
        }));
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      toggleComplete: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
              : todo
          ),
        }));
      },

      setFilter: (filter) => set({ filter }),

      getStats: () => {
        const todos = get().todos;
        return {
          total: todos.length,
          active: todos.filter((t) => !t.completed).length,
          completed: todos.filter((t) => t.completed).length,
        };
      },

      getFilteredTodos: () => {
        const { todos, filter } = get();
        if (filter === 'active') return todos.filter((t) => !t.completed);
        if (filter === 'completed') return todos.filter((t) => t.completed);
        return todos;
      },
    }),
    {
      name: 'todo-storage',
    }
  )
);