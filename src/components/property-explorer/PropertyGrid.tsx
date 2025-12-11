import { motion } from 'framer-motion';
import { Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  onToggleFavorite: (id: string) => void;
  onPropertyClick: (property: Property) => void;
}

export function PropertyGrid({ 
  properties, 
  onToggleFavorite, 
  onPropertyClick 
}: PropertyGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {properties.map((property, index) => (
        <motion.div
          key={property.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: index * 0.08,
            duration: 0.4,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <PropertyCard
            property={property}
            onToggleFavorite={onToggleFavorite}
            onClick={onPropertyClick}
          />
        </motion.div>
      ))}
    </div>
  );
}
