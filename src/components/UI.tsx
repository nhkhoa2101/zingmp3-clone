import React from 'react';
import { Play, Heart, MoreHorizontal, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CardProps {
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  isRound?: boolean;
  type?: 'song' | 'album';
  key?: React.Key;
}

export const Card = ({ image, title, subtitle, description, isRound, type = 'album' }: CardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className={cn(
        "relative overflow-hidden mb-3",
        isRound ? "rounded-full" : "rounded-lg"
      )}>
        <img 
          src={image} 
          alt={title} 
          className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <Heart size={20} className="hover:text-zing-primary" />
          <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:opacity-80">
            <Play fill="white" size={20} />
          </div>
          <MoreHorizontal size={20} />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold line-clamp-1 group-hover:text-zing-primary transition-colors">{title}</h3>
        {subtitle && <p className="text-xs text-zing-text-secondary mt-1 line-clamp-1">{subtitle}</p>}
        {description && <p className="text-xs text-zing-text-secondary mt-1 line-clamp-2">{description}</p>}
      </div>
    </div>
  );
};

interface SectionProps {
  title: string | React.ReactNode;
  children: React.ReactNode;
  showAll?: boolean;
}

export const Section = ({ title, children, showAll = false }: SectionProps) => (
  <section className="mb-12">
    <div className="flex items-center justify-between mb-5">
      {typeof title === 'string' ? (
        <h2 className="text-xl font-bold capitalize">{title}</h2>
      ) : (
        title
      )}
      {showAll && (
        <button className="text-[12px] font-bold text-zing-text-secondary hover:text-zing-primary flex items-center gap-1 uppercase cursor-pointer">
          Tất Cả
          <ChevronRight size={16} />
        </button>
      )}
    </div>
    {children}
  </section>
);
