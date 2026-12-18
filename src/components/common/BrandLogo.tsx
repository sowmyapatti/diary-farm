import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  light?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showTagline = false,
  light = false,
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const taglineSize = size === 'sm' ? 'text-[10px]' : 'text-xs';

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group transition-transform ${className}`}>
      {/* Custom Vector Icon: Stylized milk drop with farm leaf & crest */}
      <div
        className={`${iconSize} rounded-xl flex items-center justify-center relative overflow-hidden transition-all duration-300 shadow-sm ${
          light
            ? 'bg-cream-100 text-forest-900 ring-2 ring-cream-300'
            : 'bg-forest-800 text-cream-50 ring-2 ring-forest-700/40 group-hover:shadow-card'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-4/5 h-4/5"
        >
          {/* Milk Drop Silhouette */}
          <path
            d="M20 5C20 5 10 17 10 24C10 29.5228 14.4772 34 20 34C25.5228 34 30 29.5228 30 24C30 17 20 5 20 5Z"
            fill={light ? '#1b4332' : '#ffffff'}
            fillOpacity="0.9"
          />
          {/* Farm Green Sprout / Leaf overlay inside milk drop */}
          <path
            d="M20 17C17 21 16 26 21 28C21 24 23 20 20 17Z"
            fill="#4E8B57"
          />
          {/* Golden Sun / Purity accent node */}
          <circle cx="20" cy="13" r="2" fill="#E7BD68" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-serif font-bold tracking-tight leading-none ${titleSize} ${
            light ? 'text-cream-50' : 'text-forest-950'
          }`}
        >
          Quantum <span className={light ? 'text-fresh-300' : 'text-forest-700'}>Dairy</span>
        </span>
        {showTagline && (
          <span
            className={`font-sans tracking-wide mt-1 font-medium ${taglineSize} ${
              light ? 'text-cream-300' : 'text-charcoal-500'
            }`}
          >
            Fresh from Our Farm, Delivered with Care.
          </span>
        )}
      </div>
    </Link>
  );
};

