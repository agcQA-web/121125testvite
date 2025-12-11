import { motion } from 'framer-motion';
import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';

interface MapViewProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export function MapView({ properties, onPropertyClick }: MapViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-[600px] bg-[#E5E3DF] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
    >
      {/* Simplified Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#A8BBA5]/20 to-[#E5E3DF]">
        {/* Grid pattern to simulate map */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2B2B2B 1px, transparent 1px),
              linear-gradient(to bottom, #2B2B2B 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Property Pins */}
      <div className="absolute inset-0 p-12">
        {properties.map((property, index) => {
          // Distribute pins across the map area
          const x = ((index * 37) % 80) + 10; // Pseudo-random X position
          const y = ((index * 53) % 70) + 10; // Pseudo-random Y position

          return (
            <motion.button
              key={property.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05, type: 'spring', damping: 15 }}
              whileHover={{ scale: 1.2, zIndex: 10 }}
              onClick={() => onPropertyClick(property)}
              className="absolute group"
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
            >
              {/* Pin */}
              <div className="relative">
                <div className="w-10 h-10 bg-[#FF5A5F] rounded-full shadow-[0_4px_12px_rgba(255,90,95,0.4)] flex items-center justify-center border-3 border-white">
                  <MapPin className="w-5 h-5 text-white fill-white" />
                </div>

                {/* Price Badge */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <span className="text-sm font-semibold text-[#2B2B2B]">
                    ${property.price}
                  </span>
                </div>

                {/* Property Card Preview */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                >
                  <img
                    src={property.images[0]}
                    alt={property.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="font-['Fraunces'] font-bold text-lg text-[#2B2B2B] mb-1">
                      {property.name}
                    </h4>
                    <p className="text-sm text-[#2B2B2B]/60 mb-2">
                      {property.location}
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="font-semibold text-[#2B2B2B]">
                        ${property.price}
                      </span>
                      <span className="text-sm text-[#2B2B2B]/60">/ night</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Map Controls (decorative) */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-[#2B2B2B]/5 transition-colors">
          <span className="text-xl text-[#2B2B2B]">+</span>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-[#2B2B2B]/5 transition-colors">
          <span className="text-xl text-[#2B2B2B]">−</span>
        </button>
      </div>
    </motion.div>
  );
}
