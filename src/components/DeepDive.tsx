import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface DeepDiveProps {
  title?: string;
  description?: string;
  children: ReactNode;
  variant?: 'default' | 'coral' | 'sage';
  className?: string;
}

export function DeepDive({ 
  title, 
  description, 
  children, 
  variant = 'default',
  className = '' 
}: DeepDiveProps) {
  const variantStyles = {
    default: 'bg-white',
    coral: 'bg-[#FF5A5F]/5 border-[#FF5A5F]/20',
    sage: 'bg-[#A8BBA5]/5 border-[#A8BBA5]/20'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`
        ${variantStyles[variant]}
        rounded-3xl 
        shadow-[0_4px_16px_rgba(0,0,0,0.08)] 
        hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] 
        transition-shadow 
        duration-300 
        p-8 
        ${className}
      `}
    >
      {(title || description) && (
        <div className="mb-6 space-y-2">
          {title && (
            <h2 className="font-['Fraunces'] font-bold text-3xl text-[#2B2B2B]">
              {title}
            </h2>
          )}
          {description && (
            <p className="font-['Manrope'] text-base text-[#2B2B2B]/60">
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className="font-['Manrope']">
        {children}
      </div>
    </motion.div>
  );
}
