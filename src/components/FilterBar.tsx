import { motion } from 'framer-motion';
import { useTodoStore } from '@/store/todoStore';
import type { FilterType } from '@/types/todo';
import { clsx } from 'clsx';

const filterOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '进行中' },
  { value: 'completed', label: '已完成' },
];

export default function FilterBar() {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex gap-2 p-1 rounded-xl bg-zinc-900/50 backdrop-blur-sm"
    >
      {filterOptions.map((option) => (
        <motion.button
          key={option.value}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setFilter(option.value)}
          className={clsx(
            'relative flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200',
            filter === option.value
              ? 'text-white'
              : 'text-zinc-400 hover:text-zinc-200'
          )}
        >
          {filter === option.value && (
            <motion.div
              layoutId="filter-bg"
              className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">{option.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}