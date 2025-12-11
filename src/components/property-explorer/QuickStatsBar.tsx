import { motion } from 'framer-motion';
import { FilterCategory } from '@/types/property';

interface QuickStatsBarProps {
  totalResults: number;
  activeFilter: FilterCategory;
}

export function QuickStatsBar({ totalResults, activeFilter }: QuickStatsBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between text-sm font-['Manrope']"
    >
      <div className="flex items-center gap-2">
        <span className="text-[#2B2B2B] font-semibold">
          {totalResults} {totalResults === 1 ? 'property' : 'properties'}
        </span>
        {activeFilter !== 'All' && (
          <>
            <span className="text-[#2B2B2B]/40">•</span>
            <span className="text-[#2B2B2B]/60">
              Filtered by <span className="font-semibold text-[#FF5A5F]">{activeFilter}</span>
            </span>
          </>
        )}
      </div>
    </motion.div>
  );
}
