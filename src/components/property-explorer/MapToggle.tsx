import { motion } from 'framer-motion';
import { Map, Grid3x3 } from 'lucide-react';

interface MapToggleProps {
  isMapView: boolean;
  onToggle: () => void;
}

export function MapToggle({ isMapView, onToggle }: MapToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 bg-[#2B2B2B] text-white px-6 py-3 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-shadow flex items-center gap-2 font-['Manrope'] font-semibold"
    >
      {isMapView ? (
        <>
          <Grid3x3 className="w-5 h-5" />
          <span>Show Grid</span>
        </>
      ) : (
        <>
          <Map className="w-5 h-5" />
          <span>Show Map</span>
        </>
      )}
    </motion.button>
  );
}
