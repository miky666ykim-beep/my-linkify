import React from 'react';
import { ThemeConfig } from '../types';
import { PRESET_THEMES } from '../data/themes';
import { Palette, Check, Sparkles, Type, RectangleHorizontal } from 'lucide-react';

interface ThemeSelectorProps {
  currentThemeId: string;
  customTheme?: Partial<ThemeConfig>;
  onSelectTheme: (themeId: string) => void;
  onUpdateCustomTheme: (customProps: Partial<ThemeConfig>) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentThemeId,
  customTheme = {},
  onSelectTheme,
  onUpdateCustomTheme,
}) => {
  const activePreset = PRESET_THEMES.find((t) => t.id === currentThemeId) || PRESET_THEMES[0];
  const effectiveTheme: ThemeConfig = { ...activePreset, ...customTheme };

  return (
    <div className="space-y-6">
      {/* Preset Themes Grid */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
        <h3 className="text-white font-semibold text-base mb-1 flex items-center gap-2">
          <Palette className="w-5 h-5 text-indigo-400" />
          <span>Temi Predefiniti</span>
        </h3>
        <p className="text-xs text-zinc-400 mb-4">
          Scegli un'estetica già pronta per la tua pagina link.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRESET_THEMES.map((theme) => {
            const isSelected = currentThemeId === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme.id)}
                className={`relative flex flex-col p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer overflow-hidden group ${
                  isSelected
                    ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-zinc-950'
                    : 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700'
                }`}
              >
                {/* Visual Theme Mini Preview Box */}
                <div
                  className={`w-full h-16 rounded-lg mb-2.5 p-2 flex flex-col justify-between ${
                    theme.bgType === 'gradient' ? theme.bgGradient : ''
                  }`}
                  style={{
                    backgroundColor: theme.bgType === 'solid' || theme.bgType === 'dark' ? theme.bgColor : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-3 h-3 rounded-full bg-white/20 border border-white/40" />
                    {isSelected && (
                      <span className="bg-indigo-600 text-white rounded-full p-0.5 shadow-sm">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  {/* Button bar preview */}
                  <div
                    className="w-full h-3 rounded-sm border opacity-90 shadow-xs"
                    style={{
                      backgroundColor: theme.buttonBg,
                      borderColor: theme.buttonBorderColor,
                    }}
                  />
                </div>

                <span className="font-semibold text-xs text-white group-hover:text-indigo-300 transition">
                  {theme.name}
                </span>
                <span className="text-[10px] text-zinc-400 line-clamp-1 mt-0.5">
                  {theme.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fine-Tuning & Custom Theme Controls */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
        <h3 className="text-white font-semibold text-base flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Personalizza Dettagli Tema</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Button Style Picker */}
          <div>
            <label className="block font-medium text-zinc-300 mb-2 flex items-center gap-1.5">
              <RectangleHorizontal className="w-4 h-4 text-indigo-400" />
              <span>Stile dei Bottoni</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['pill', 'rounded', 'square', 'outline', 'glass', 'retro'] as ThemeConfig['buttonStyle'][]).map(
                (style) => {
                  const active = effectiveTheme.buttonStyle === style;
                  return (
                    <button
                      key={style}
                      onClick={() => onUpdateCustomTheme({ buttonStyle: style })}
                      className={`py-2 px-2 rounded-xl border text-center capitalize transition cursor-pointer ${
                        active
                          ? 'border-indigo-500 bg-indigo-600/20 text-indigo-300 font-semibold'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {style}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Typography Picker */}
          <div>
            <label className="block font-medium text-zinc-300 mb-2 flex items-center gap-1.5">
              <Type className="w-4 h-4 text-indigo-400" />
              <span>Carattere (Font)</span>
            </label>
            <select
              value={effectiveTheme.fontFamily}
              onChange={(e) => onUpdateCustomTheme({ fontFamily: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-hidden focus:border-indigo-500"
            >
              <option value="Inter, sans-serif">Inter (Modern Clean)</option>
              <option value="'Plus Jakarta Sans', sans-serif">Plus Jakarta (Modern Soft)</option>
              <option value="'Playfair Display', serif">Playfair Display (Serif Elegante)</option>
              <option value="'Space Grotesk', monospace">Space Grotesk (Tech Monospace)</option>
              <option value="Outfit, sans-serif">Outfit (Geometric)</option>
            </select>
          </div>

          {/* Color Customizations */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-zinc-800">
            <div>
              <label className="block text-zinc-400 text-[11px] mb-1">Colore Testo</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effectiveTheme.textColor}
                  onChange={(e) => onUpdateCustomTheme({ textColor: e.target.value })}
                  className="w-8 h-8 rounded-lg bg-transparent border border-zinc-700 cursor-pointer"
                />
                <span className="text-zinc-300 font-mono text-[11px]">{effectiveTheme.textColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 text-[11px] mb-1">Fondo Bottoni</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effectiveTheme.buttonBg.startsWith('#') ? effectiveTheme.buttonBg : '#ffffff'}
                  onChange={(e) => onUpdateCustomTheme({ buttonBg: e.target.value })}
                  className="w-8 h-8 rounded-lg bg-transparent border border-zinc-700 cursor-pointer"
                />
                <span className="text-zinc-300 font-mono text-[11px]">Sfondo</span>
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 text-[11px] mb-1">Testo Bottoni</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effectiveTheme.buttonTextColor.startsWith('#') ? effectiveTheme.buttonTextColor : '#000000'}
                  onChange={(e) => onUpdateCustomTheme({ buttonTextColor: e.target.value })}
                  className="w-8 h-8 rounded-lg bg-transparent border border-zinc-700 cursor-pointer"
                />
                <span className="text-zinc-300 font-mono text-[11px]">Testo</span>
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 text-[11px] mb-1">Colore Accento</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effectiveTheme.accentColor}
                  onChange={(e) => onUpdateCustomTheme({ accentColor: e.target.value })}
                  className="w-8 h-8 rounded-lg bg-transparent border border-zinc-700 cursor-pointer"
                />
                <span className="text-zinc-300 font-mono text-[11px]">{effectiveTheme.accentColor}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
