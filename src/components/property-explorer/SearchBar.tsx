import { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  onSearch?: (location: string, dates: string, guests: number) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [location, setLocation] = useState('');
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    onSearch?.(location, dates, guests);
    setIsExpanded(false);
  };

  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        layout
        className="relative z-50 mx-auto"
        style={{ maxWidth: isExpanded ? '800px' : '600px' }}
      >
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.button
              key="collapsed"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={() => setIsExpanded(true)}
              className="w-full bg-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-all duration-300 px-8 py-4 flex items-center gap-4"
            >
              <Search className="w-5 h-5 text-[#FF5A5F]" />
              <div className="flex-1 text-left">
                <span className="text-sm font-semibold text-[#2B2B2B]">
                  Where to?
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-[#2B2B2B]/60">
                <span>Any week</span>
                <span>Add guests</span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-8"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">
                    Where
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2B2B2B]/40" />
                    <Input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Search destinations"
                      className="pl-12 h-14 rounded-xl border-[#2B2B2B]/10 focus:border-[#FF5A5F] focus:ring-[#FF5A5F]"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">
                    When
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2B2B2B]/40" />
                    <Input
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      placeholder="Add dates"
                      className="pl-12 h-14 rounded-xl border-[#2B2B2B]/10 focus:border-[#FF5A5F] focus:ring-[#FF5A5F]"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">
                    Who
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2B2B2B]/40" />
                    <Input
                      type="number"
                      min="1"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                      placeholder="Add guests"
                      className="pl-12 h-14 rounded-xl border-[#2B2B2B]/10 focus:border-[#FF5A5F] focus:ring-[#FF5A5F]"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-3 pt-2"
                >
                  <Button
                    variant="outline"
                    onClick={() => setIsExpanded(false)}
                    className="flex-1 h-12 rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSearch}
                    className="flex-1 h-12 rounded-xl bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
