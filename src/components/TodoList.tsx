import { motion, AnimatePresence } from 'framer-motion';
import { Inbox } from 'lucide-react';
import type { Todo } from '@/types/todo';
import TodoCard from './TodoCard';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
}

export default function TodoList({ todos, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Inbox className="h-16 w-16 text-zinc-600" />
        </motion.div>
        <p className="mt-4 text-lg text-zinc-500">暂无待办事项</p>
        <p className="text-sm text-zinc-600">点击上方按钮添加新任务</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {todos.map((todo, index) => (
          <TodoCard key={todo.id} todo={todo} onEdit={onEdit} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
}