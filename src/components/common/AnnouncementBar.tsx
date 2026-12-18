import React from 'react';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-forest-950 text-cream-100 text-xs py-2 px-4 border-b border-forest-800/80">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-forest-800 text-fresh-300 border border-forest-700">
            <MapPin className="h-3 w-3" />
            TELANGANA
          </span>
          <span className="hidden sm:inline text-cream-200">
            Check your PIN code for configured delivery-area availability.
          </span>
          <span className="sm:hidden text-cream-200">
            Check delivery availability in your area.
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs font-medium">
          <Link
            to="/delivery-areas"
            className="inline-flex items-center gap-1 text-cream-200 hover:text-white underline underline-offset-2 transition-colors"
          >
            Check PIN code
          </Link>
        </div>
      </div>
    </div>
  );
};

