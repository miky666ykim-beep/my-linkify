import React, { useState } from 'react';
import { CustomLink } from '../types';
import { DynamicIcon, IconPickerModal } from './IconPicker';
import { 
  Plus, Trash2, Pin, Eye, EyeOff, ArrowUp, ArrowDown, 
  ExternalLink, Sparkles, Tag, Layers, MousePointer
} from 'lucide-react';

interface LinkEditorProps {
  links: CustomLink[];
  onUpdateLinks: (links: CustomLink[]) => void;
}

export const LinkEditor: React.FC<LinkEditorProps> = ({ links, onUpdateLinks }) => {
  const [editingIconForId, setEditingIconForId] = useState<string | null>(null);
  const [expandedLinkId, setExpandedLinkId] = useState<string | null>(null);

  const handleAddLink = () => {
    const newLink: CustomLink = {
      id: `lnk-${Date.now()}`,
      title: 'Nuovo Link Personalizzato',
      subtitle: 'Aggiungi una descrizione o dettagli',
      url: 'https://example.com',
      icon: 'ExternalLink',
      active: true,
      clicksCount: 0,
    };
    onUpdateLinks([newLink, ...links]);
    setExpandedLinkId(newLink.id);
  };

  const handleUpdateLink = (id: string, fields: Partial<CustomLink>) => {
    onUpdateLinks(
      links.map((link) => (link.id === id ? { ...link, ...fields } : link))
    );
  };

  const handleDeleteLink = (id: string) => {
    onUpdateLinks(links.filter((link) => link.id !== id));
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === links.length - 1)
    ) {
      return;
    }
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const updated = [...links];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    onUpdateLinks(updated);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner Actions */}
      <div className="flex items-center justify-between gap-3 bg-zinc-900/80 border border-zinc-800 p-4 rounded-2xl">
        <div>
          <h3 className="text-white font-semibold flex items-center gap-2 text-base">
            <Layers className="w-5 h-5 text-indigo-400" />
            <span>Gestisci Link ({links.length})</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Aggiungi, modifica e riordina i link visibili sulla tua pagina.
          </p>
        </div>
        <button
          onClick={handleAddLink}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Aggiungi Link</span>
        </button>
      </div>

      {/* Links List */}
      <div className="space-y-3">
        {links.map((link, index) => {
          const isExpanded = expandedLinkId === link.id;

          return (
            <div
              key={link.id}
              className={`bg-zinc-900 border rounded-2xl transition-all duration-200 overflow-hidden ${
                link.pinned
                  ? 'border-indigo-500/50 bg-indigo-950/10'
                  : 'border-zinc-800/80 hover:border-zinc-700'
              } ${!link.active ? 'opacity-60' : ''}`}
            >
              {/* Header Bar */}
              <div className="p-3.5 flex items-center justify-between gap-3 bg-zinc-900/90">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Icon Button */}
                  <button
                    onClick={() => setEditingIconForId(link.id)}
                    className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-indigo-400 hover:text-white hover:border-indigo-500/50 transition relative group cursor-pointer"
                    title="Cambia Icona"
                  >
                    <DynamicIcon name={link.icon} className="w-5 h-5" />
                    <span className="absolute -bottom-1 -right-1 bg-zinc-800 text-[9px] text-zinc-300 px-1 rounded-sm border border-zinc-700 opacity-0 group-hover:opacity-100 transition">
                      Edit
                    </span>
                  </button>

                  {/* Title & URL preview */}
                  <div
                    className="min-w-0 cursor-pointer flex-1"
                    onClick={() => setExpandedLinkId(isExpanded ? null : link.id)}
                  >
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm text-white truncate">
                        {link.title || 'Senza Titolo'}
                      </h4>
                      {link.pinned && (
                        <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-indigo-500/30 flex items-center gap-1 shrink-0">
                          <Pin className="w-2.5 h-2.5" /> Pinned
                        </span>
                      )}
                      {link.badge && (
                        <span className="bg-rose-500/20 text-rose-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-rose-500/30 shrink-0">
                          {link.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 truncate flex items-center gap-1.5 mt-0.5">
                      <span className="truncate">{link.url}</span>
                      <span className="text-[10px] text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded-md border border-zinc-800 shrink-0 flex items-center gap-1">
                        <MousePointer className="w-2.5 h-2.5" /> {link.clicksCount || 0} click
                      </span>
                    </p>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  {/* Pin Toggle */}
                  <button
                    onClick={() => handleUpdateLink(link.id, { pinned: !link.pinned })}
                    className={`p-2 rounded-lg text-xs transition cursor-pointer ${
                      link.pinned
                        ? 'text-indigo-400 bg-indigo-500/20'
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
                    }`}
                    title={link.pinned ? 'Rimuovi Pin' : 'Fissa in alto (Pin)'}
                  >
                    <Pin className="w-4 h-4" />
                  </button>

                  {/* Visibility Toggle */}
                  <button
                    onClick={() => handleUpdateLink(link.id, { active: !link.active })}
                    className={`p-2 rounded-lg text-xs transition cursor-pointer ${
                      link.active
                        ? 'text-emerald-400 hover:bg-emerald-500/10'
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
                    }`}
                    title={link.active ? 'Disattiva Link' : 'Attiva Link'}
                  >
                    {link.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  {/* Reorder Up/Down */}
                  <div className="flex flex-col border-l border-zinc-800 pl-1 ml-1">
                    <button
                      disabled={index === 0}
                      onClick={() => handleMove(index, 'up')}
                      className="p-1 text-zinc-500 hover:text-white disabled:opacity-30 cursor-pointer"
                      title="Sposta su"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={index === links.length - 1}
                      onClick={() => handleMove(index, 'down')}
                      className="p-1 text-zinc-500 hover:text-white disabled:opacity-30 cursor-pointer"
                      title="Sposta giù"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Expand/Delete Toggle */}
                  <button
                    onClick={() => handleDeleteLink(link.id)}
                    className="p-2 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition ml-1 cursor-pointer"
                    title="Elimina Link"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Expanded Form Section */}
              {isExpanded && (
                <div className="p-4 bg-zinc-950/80 border-t border-zinc-800/80 space-y-3.5 animate-in fade-in duration-150 text-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Title */}
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1">
                        Titolo del Link
                      </label>
                      <input
                        type="text"
                        value={link.title}
                        onChange={(e) => handleUpdateLink(link.id, { title: e.target.value })}
                        placeholder="Es. Il Mio Nuovo Libro"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
                      />
                    </div>

                    {/* Subtitle */}
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1">
                        Sottotitolo / Descrizione breva
                      </label>
                      <input
                        type="text"
                        value={link.subtitle || ''}
                        onChange={(e) => handleUpdateLink(link.id, { subtitle: e.target.value })}
                        placeholder="Es. Disponibile su Amazon con spedizione gratuita"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* URL */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">
                      URL di Destinazione
                    </label>
                    <div className="relative">
                      <ExternalLink className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                      <input
                        type="url"
                        value={link.url}
                        onChange={(e) => handleUpdateLink(link.id, { url: e.target.value })}
                        placeholder="https://..."
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Badges & Effects */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t border-zinc-800/60">
                    {/* Badge text */}
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1 flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 text-rose-400" /> Badge In evidenza
                      </label>
                      <input
                        type="text"
                        value={link.badge || ''}
                        onChange={(e) => handleUpdateLink(link.id, { badge: e.target.value })}
                        placeholder="Es. OFFERTA, NUOVO, HOT"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500 text-xs"
                      />
                    </div>

                    {/* Animation Style */}
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Effetto Animazione
                      </label>
                      <select
                        value={link.animation || 'none'}
                        onChange={(e) => handleUpdateLink(link.id, { animation: e.target.value as CustomLink['animation'] })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-hidden focus:border-indigo-500 text-xs"
                      >
                        <option value="none">Nessuna animazione</option>
                        <option value="bounce">Rimbalzo (Bounce)</option>
                        <option value="pulse">Pulsazione (Pulse)</option>
                        <option value="glow">Bagliore (Glow)</option>
                        <option value="shimmer">Luce Riflessa (Shimmer)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {links.length === 0 && (
          <div className="text-center py-12 bg-zinc-900/50 border border-dashed border-zinc-800 rounded-2xl p-6">
            <p className="text-zinc-400 text-sm mb-3">Nessun link presente al momento.</p>
            <button
              onClick={handleAddLink}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-4 py-2 rounded-xl transition cursor-pointer"
            >
              Aggiungi il tuo primo link
            </button>
          </div>
        )}
      </div>

      {/* Icon Picker Modal */}
      {editingIconForId && (
        <IconPickerModal
          selectedIcon={links.find((l) => l.id === editingIconForId)?.icon || 'Globe'}
          onSelectIcon={(newIcon) => {
            handleUpdateLink(editingIconForId, { icon: newIcon });
            setEditingIconForId(null);
          }}
          onClose={() => setEditingIconForId(null)}
        />
      )}
    </div>
  );
};
