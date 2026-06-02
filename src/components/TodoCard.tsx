import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Pencil, Trash2, Calendar, GripVertical } from 'lucide-react';
import type { Todo } from '@/types/todo';
import { priorityColors, priorityLabels } from '@/types/todo';
import { useTodoStore } from '@/store/todoStore';
import { clsx } from 'clsx';

interface TodoCardProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  index: number;
}

export default function TodoCard({ todo, onEdit, index }: TodoCardProps) {
  const toggleComplete = useTodoStore((state) => state.toggleComplete);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => deleteTodo(todo.id), 300);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  return (
    <AnimatePresence>
      {!isDeleting && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(139, 92, 246, 0.15)' }}
          className={clsx(
            'group relative flex items-center gap-3 rounded-xl bg-zinc-900/80 backdrop-blur-sm p-4 border border-zinc-800/50 transition-all duration-200',
            todo.completed && 'opacity-60'
          )}
        >
          <div className={clsx('absolute left-0 top-0 bottom-0 w-1 rounded-l-xl', priorityColors[todo.priority])} />
          
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <GripVertical className="h-4 w-4 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleComplete(todo.id)}
              className={clsx(
                'flex items-center justify-center rounded-full w-6 h-6 border-2 transition-all duration-200',
                todo.completed
                  ? 'bg-gradient-to-r from-violet-500 to-indigo-500 border-transparent'
                  : 'border-zinc-600 hover:border-violet-500'
              )}
            >
              {todo.completed && <Check className="h-4 w-4 text-white" />}
            </motion.button>

            <div className="flex-1 min-w-0">
              <p className={clsx(
                'text-base font-medium text-zinc-100 truncate transition-all duration-200',
                todo.completed && 'line-through text-zinc-500'
              )}>
                {todo.title}
              </p>
              {todo.description && (
                <p className="text-sm text-zinc-500 truncate mt-0.5">{todo.description}</p>
              )}
              <div className="flex items-center gap-2 mt-1">
                <span className={clsx(
                  'text-xs px-2 py-0.5 rounded-full',
                  priorityColors[todo.priority],
                  'text-white'
                )}>
                  {priorityLabels[todo.priority]}
                </span>
                {todo.dueDate && (
                  <span className="flex items-center gap-1 text-xs text-zinc-500">
                    <Calendar className="h-3 w-3" />
                    {formatDate(todo.dueDate)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(todo)}
              className="p-2 rounded-lg text-zinc-400 hover:text-violet-400 hover:bg-zinc-800/50 transition-colors"
            >
              <Pencil className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDelete}
              className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-800/50 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}