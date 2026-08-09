import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Search, X } from 'lucide-react';

export const ICON_LIST = [
  'Sparkles', 'Code', 'Mic', 'Mail', 'Coffee', 'Palette', 'Calendar', 'Camera', 
  'BookOpen', 'ShoppingBag', 'MapPin', 'Globe', 'ExternalLink', 'Flame', 'Star', 
  'Gift', 'Heart', 'Music', 'Play', 'Video', 'Podcast', 'Instagram', 'Facebook', 'Threads', 'Pinterest', 'Youtube', 
  'Twitter', 'Github', 'Linkedin', 'MessageCircle', 'Send', 'Phone', 'Lock', 
  'Tag', 'Store', 'Ticket', 'Briefcase', 'Book', 'Headphones', 'Shirt', 'Compass',
  'Zap', 'Award', 'Smile', 'PenTool', 'CheckCircle2', 'Radio'
];

export const DynamicIcon: React.FC<{ name: string; className?: string; size?: number }> = ({ name, className = "w-5 h-5", size }) => {
  const normalized = name.toLowerCase();

  if (normalized === 'threads') {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12a7 7 0 1 1-7-7c3.87 0 7 2.5 7 7 0 2.5-1.5 4-3.5 4s-3.5-1.5-3.5-4c0-2 1.2-3.2 3.2-3.2 1.3 0 2.3.8 2.3 2" />
      </svg>
    );
  }

  if (normalized === 'pinterest') {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345c-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
      </svg>
    );
  }

  if (normalized === 'facebook') {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  const IconComponent = (LucideIcons as Record<string, React.FC<LucideIcons.LucideProps>>)[name] || LucideIcons.Globe;
  return <IconComponent className={className} size={size} />;
};

interface IconPickerProps {
  selectedIcon: string;
  onSelectIcon: (iconName: string) => void;
  onClose: () => void;
}

export const IconPickerModal: React.FC<IconPickerProps> = ({ selectedIcon, onSelectIcon, onClose }) => {
  const [query, setQuery] = useState('');

  const filteredIcons = ICON_LIST.filter(icon =>
    icon.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-5 text-white shadow-2xl animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <span>Scegli Icona</span>
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mb-4">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca icona (es. Sparkles, Mail, Code)..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500 transition"
          />
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-5 gap-2 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          {filteredIcons.map((iconName) => {
            const isSelected = selectedIcon === iconName;
            return (
              <button
                key={iconName}
                onClick={() => {
                  onSelectIcon(iconName);
                  onClose();
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition group ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400'
                    : 'bg-zinc-950/60 border-zinc-800/80 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300'
                }`}
              >
                <DynamicIcon name={iconName} className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] mt-1.5 text-zinc-400 truncate max-w-full">{iconName}</span>
              </button>
            );
          })}
        </div>

        {filteredIcons.length === 0 && (
          <div className="text-center py-8 text-zinc-500 text-sm">
            Nessuna icona trovata per "{query}"
          </div>
        )}
      </div>
    </div>
  );
};
