import { motion } from 'framer-motion';
import { FilterCategory } from '@/types/property';
import { 
  Waves, 
  Home, 
  TrendingUp, 
  PawPrint, 
  Crown, 
  Trees, 
  Building2,
  Grid3x3
} from 'lucide-react';

interface FilterChipsProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
}

const filters: { label: FilterCategory; icon: React.ReactNode }[] = [
  { label: 'All', icon: <Grid3x3 className="w-5 h-5" /> },
  { label: 'Beachfront', icon: <Waves className="w-5 h-5" /> },
  { label: 'Cabins', icon: <Home className="w-5 h-5" /> },
  { label: 'Trending', icon: <TrendingUp className="w-5 h-5" /> },
  { label: 'Pet-friendly', icon: <PawPrint className="w-5 h-5" /> },
  { label: 'Luxury', icon: <Crown className="w-5 h-5" /> },
  { label: 'Countryside', icon: <Trees className="w-5 h-5" /> },
  { label: 'City', icon: <Building2 className="w-5 h-5" /> },
];

export function FilterChips({ activeFilter, onFilterChange }: FilterChipsProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex gap-2 pb-2">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.label;
          
          return (
            <motion.button
              key={filter.label}
              onClick={() => onFilterChange(filter.label)}
              whileTap={{ scale: 0.95 }}
              animate={isActive ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.2 }}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap
                font-['Manrope'] font-semibold text-sm transition-all duration-200
                ${
                  isActive
                    ? 'bg-[#FF5A5F] text-white shadow-[0_4px_16px_rgba(255,90,95,0.3)]'
                    : 'bg-white text-[#2B2B2B] hover:bg-[#2B2B2B]/5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
                }
              `}
            >
              {filter.icon}
              <span>{filter.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
