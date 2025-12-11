import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  onToggleFavorite: (id: string) => void;
  onClick: (property: Property) => void;
}

export function PropertyCard({ property, onToggleFavorite, onClick }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageDirection, setImageDirection] = useState(0);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageDirection(-1);
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(property.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(property)}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-shadow duration-300">
        {/* Image Carousel */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#2B2B2B]/5">
          <AnimatePresence initial={false} custom={imageDirection}>
            <motion.img
              key={currentImageIndex}
              src={property.images[currentImageIndex]}
              alt={property.name}
              custom={imageDirection}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Navigation Arrows */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-white"
              >
                <span className="text-[#2B2B2B] text-lg">‹</span>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-white"
              >
                <span className="text-[#2B2B2B] text-lg">›</span>
              </button>
            </>
          )}

          {/* Favorite Button */}
          <motion.button
            onClick={handleToggleFavorite}
            whileTap={{ scale: 0.9 }}
            className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <motion.div
              animate={property.isFavorite ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={`w-5 h-5 ${
                  property.isFavorite
                    ? 'fill-[#FF5A5F] text-[#FF5A5F]'
                    : 'text-[#2B2B2B]'
                }`}
              />
            </motion.div>
          </motion.button>

          {/* Image Dots */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setImageDirection(index > currentImageIndex ? 1 : -1);
                    setCurrentImageIndex(index);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    index === currentImageIndex
                      ? 'bg-white w-4'
                      : 'bg-white/60 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-['Fraunces'] font-bold text-2xl text-[#2B2B2B] leading-tight">
              {property.name}
            </h3>
            <div className="flex items-center gap-1 bg-[#2B2B2B] text-white px-2.5 py-1 rounded-lg flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-white" />
              <span className="text-sm font-semibold">{property.rating}</span>
            </div>
          </div>

          <p className="text-sm text-[#2B2B2B]/60 mb-3 font-['Manrope']">
            {property.location}
          </p>

          <div className="flex items-baseline gap-1">
            <span className="font-['Manrope'] font-semibold text-lg text-[#2B2B2B]">
              ${property.price}
            </span>
            <span className="text-sm text-[#2B2B2B]/60 font-['Manrope']">
              / night
            </span>
          </div>

          <p className="text-xs text-[#2B2B2B]/50 mt-1 font-['Manrope']">
            {property.reviewCount} reviews
          </p>
        </div>
      </div>
    </motion.div>
  );
}
