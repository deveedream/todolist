import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Todo, Priority } from '@/types/todo';
import { priorityLabels } from '@/types/todo';
import { useTodoStore } from '@/store/todoStore';
import { clsx } from 'clsx';

interface TodoFormProps {
  todo?: Todo;
  onClose: () => void;
}

export default function TodoForm({ todo, onClose }: TodoFormProps) {
  const addTodo = useTodoStore((state) => state.addTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);

  const [title, setTitle] = useState(todo?.title || '');
  const [description, setDescription] = useState(todo?.description || '');
  const [priority, setPriority] = useState<Priority>(todo?.priority || 'medium');
  const [dueDate, setDueDate] = useState(todo?.dueDate || '');

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description || '');
      setPriority(todo.priority);
      setDueDate(todo.dueDate || '');
    }
  }, [todo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (todo) {
      updateTodo(todo.id, {
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || undefined,
      });
    } else {
      addTodo(title.trim(), priority, dueDate || undefined, description.trim() || undefined);
    }
    onClose();
  };

  const priorities: Priority[] = ['high', 'medium', 'low'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">任务标题</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入任务标题..."
          className={clsx(
            'w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5',
            'text-white placeholder-zinc-500',
            'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500',
            'transition-all duration-200'
          )}
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">任务描述</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="添加详细描述（可选）..."
          rows={3}
          className={clsx(
            'w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5',
            'text-white placeholder-zinc-500 resize-none',
            'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500',
            'transition-all duration-200'
          )}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">优先级</label>
        <div className="flex gap-2">
          {priorities.map((p) => (
            <motion.button
              key={p}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPriority(p)}
              className={clsx(
                'flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                priority === p
                  ? p === 'high'
                    ? 'bg-red-500/20 border-red-500 text-red-400 border'
                    : p === 'medium'
                    ? 'bg-orange-500/20 border-orange-500 text-orange-400 border'
                    : 'bg-green-500/20 border-green-500 text-green-400 border'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400 border hover:border-zinc-600'
              )}
            >
              {priorityLabels[p]}
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">截止日期</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className={clsx(
            'w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5',
            'text-white',
            'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500',
            'transition-all duration-200'
          )}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClose}
          className={clsx(
            'flex-1 rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5',
            'text-zinc-400 font-medium',
            'hover:bg-zinc-700 hover:text-white transition-all duration-200'
          )}
        >
          取消
        </motion.button>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={clsx(
            'flex-1 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5',
            'text-white font-medium',
            'hover:from-violet-500 hover:to-indigo-500 transition-all duration-200',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          disabled={!title.trim()}
        >
          {todo ? '保存修改' : '添加任务'}
        </motion.button>
      </div>
    </form>
  );
}