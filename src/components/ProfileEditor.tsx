import React, { useRef } from 'react';
import { Profile, SocialLink } from '../types';
import { User, BadgeCheck, Share2, AtSign, Image as ImageIcon, Globe, Upload, Plus } from 'lucide-react';
import { DynamicIcon } from './IconPicker';

interface ProfileEditorProps {
  profile: Profile;
  onUpdateProfile: (fields: Partial<Profile>) => void;
}

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
];

const STANDARD_PLATFORMS: { id: string; platform: string; label: string; icon: string; placeholder: string }[] = [
  { id: 'instagram', platform: 'instagram', label: 'Instagram', icon: 'Instagram', placeholder: 'https://instagram.com/username' },
  { id: 'facebook', platform: 'facebook', label: 'Facebook', icon: 'Facebook', placeholder: 'https://facebook.com/username' },
  { id: 'threads', platform: 'threads', label: 'Threads', icon: 'Threads', placeholder: 'https://threads.net/@username' },
  { id: 'pinterest', platform: 'pinterest', label: 'Pinterest', icon: 'Pinterest', placeholder: 'https://pinterest.com/username' },
  { id: 'youtube', platform: 'youtube', label: 'YouTube', icon: 'Youtube', placeholder: 'https://youtube.com/@canale' },
  { id: 'twitter', platform: 'twitter', label: 'Twitter / X', icon: 'Twitter', placeholder: 'https://x.com/username' },
  { id: 'github', platform: 'github', label: 'GitHub', icon: 'Github', placeholder: 'https://github.com/username' },
  { id: 'linkedin', platform: 'linkedin', label: 'LinkedIn', icon: 'Linkedin', placeholder: 'https://linkedin.com/in/username' },
  { id: 'tiktok', platform: 'tiktok', label: 'TikTok', icon: 'Video', placeholder: 'https://tiktok.com/@username' },
  { id: 'whatsapp', platform: 'whatsapp', label: 'WhatsApp', icon: 'MessageCircle', placeholder: 'https://wa.me/393331234567' },
  { id: 'telegram', platform: 'telegram', label: 'Telegram', icon: 'Send', placeholder: 'https://t.me/username' },
  { id: 'spotify', platform: 'spotify', label: 'Spotify', icon: 'Music', placeholder: 'https://open.spotify.com/artist/...' },
  { id: 'mail', platform: 'mail', label: 'Email', icon: 'Mail', placeholder: 'mailto:info@esempio.it' },
  { id: 'website', platform: 'website', label: 'Sito Web', icon: 'Globe', placeholder: 'https://iltuosito.it' },
];

export const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile, onUpdateProfile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ensure all standard platforms exist in profile.socialLinks
  const currentSocialsMap = new Map(profile.socialLinks.map((s) => [s.platform.toLowerCase(), s]));

  const allSocials: SocialLink[] = STANDARD_PLATFORMS.map((p) => {
    const existing = currentSocialsMap.get(p.platform);
    if (existing) return existing;
    return {
      id: p.id,
      platform: p.platform as any,
      url: '',
      enabled: false,
    };
  });

  const handleSocialLinkChange = (platformKey: string, url: string, enabled: boolean) => {
    const exists = profile.socialLinks.some((s) => s.platform.toLowerCase() === platformKey);
    let updatedSocials: SocialLink[];

    if (exists) {
      updatedSocials = profile.socialLinks.map((s) =>
        s.platform.toLowerCase() === platformKey ? { ...s, url, enabled } : s
      );
    } else {
      updatedSocials = [
        ...profile.socialLinks,
        {
          id: platformKey,
          platform: platformKey as any,
          url,
          enabled,
        },
      ];
    }
    onUpdateProfile({ socialLinks: updatedSocials });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Seleziona un file immagine valido (JPEG, PNG, WEBP, ecc.)');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdateProfile({ avatarUrl: event.target.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Details Card */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
        <h3 className="text-white font-semibold text-base flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-400" />
          <span>Informazioni Profilo</span>
        </h3>

        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-zinc-950/60 rounded-xl border border-zinc-800/80">
          <div className="relative group shrink-0">
            <img
              src={profile.avatarUrl}
              alt={profile.title}
              className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500/50 shadow-md"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white text-[10px] font-medium cursor-pointer gap-1"
              title="Carica foto dal computer"
            >
              <Upload className="w-4 h-4" />
              <span>Cambia</span>
            </button>
          </div>

          <div className="space-y-2.5 flex-1 w-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-indigo-400" /> Foto Profilo
              </label>

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Carica da Computer</span>
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                value={profile.avatarUrl.startsWith('data:') ? '[Immagine caricata dal computer]' : profile.avatarUrl}
                onChange={(e) => onUpdateProfile({ avatarUrl: e.target.value })}
                placeholder="Oppure inserisci URL immagine (https://...)"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
              />
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] text-zinc-500 shrink-0">Avatar predefiniti:</span>
              <div className="flex gap-1.5 overflow-x-auto custom-scrollbar pb-1">
                {AVATAR_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onUpdateProfile({ avatarUrl: preset })}
                    className="w-6 h-6 rounded-full overflow-hidden border border-zinc-700 hover:border-indigo-500 transition shrink-0 cursor-pointer"
                  >
                    <img src={preset} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Name & Handle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              Nome Visualizzato
            </label>
            <input
              type="text"
              value={profile.title}
              onChange={(e) => onUpdateProfile({ title: e.target.value })}
              placeholder="Es. Mario Rossi"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              Handle / Username Slug
            </label>
            <div className="relative">
              <AtSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={profile.handle}
                onChange={(e) => onUpdateProfile({ handle: e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '') })}
                placeholder="mariorossi"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">
            Bio / Descrizione
          </label>
          <textarea
            rows={3}
            value={profile.bio}
            onChange={(e) => onUpdateProfile({ bio: e.target.value })}
            placeholder="Scrivi qualcosa di interessante su di te..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white placeholder-zinc-500 focus:outline-hidden focus:border-indigo-500 resize-none"
          />
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800 text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
            <input
              type="checkbox"
              checked={profile.verified}
              onChange={(e) => onUpdateProfile({ verified: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded-sm cursor-pointer"
            />
            <span className="flex items-center gap-1">
              <BadgeCheck className="w-4 h-4 text-sky-400" /> Badge di Verifica spunta blu
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
            <input
              type="checkbox"
              checked={profile.showShareButton}
              onChange={(e) => onUpdateProfile({ showShareButton: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded-sm cursor-pointer"
            />
            <span className="flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5 text-zinc-400" /> Mostra Pulsante Condividi in alto
            </span>
          </label>
        </div>
      </div>

      {/* Header Social Icons */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold text-base flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" />
              <span>Icone Social Header</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Spunta le icone da attivare ed inserisci i relativi link. Compariranno in alto sul tuo profilo, subito sotto la bio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {STANDARD_PLATFORMS.map((platform) => {
            const currentSocial = currentSocialsMap.get(platform.platform.toLowerCase());
            const isEnabled = currentSocial?.enabled || false;
            const currentUrl = currentSocial?.url || '';

            return (
              <div
                key={platform.id}
                className={`p-3 rounded-xl border transition flex items-center gap-3 ${
                  isEnabled
                    ? 'bg-zinc-950 border-indigo-500/40 ring-1 ring-indigo-500/20'
                    : 'bg-zinc-950/60 border-zinc-800/80 opacity-75 hover:opacity-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isEnabled}
                  onChange={(e) => handleSocialLinkChange(platform.platform, currentUrl, e.target.checked)}
                  className="w-4 h-4 accent-indigo-600 rounded-sm cursor-pointer shrink-0"
                  id={`social-chk-${platform.id}`}
                />

                <div className={`p-1.5 rounded-lg shrink-0 ${isEnabled ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800 text-zinc-400'}`}>
                  <DynamicIcon name={platform.icon} className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <label htmlFor={`social-chk-${platform.id}`} className="block font-semibold text-zinc-200 cursor-pointer text-xs">
                    {platform.label}
                  </label>
                  <input
                    type="url"
                    value={currentUrl}
                    onChange={(e) => handleSocialLinkChange(platform.platform, e.target.value, isEnabled || e.target.value.trim().length > 0)}
                    placeholder={platform.placeholder}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-white placeholder-zinc-600 focus:outline-hidden focus:border-indigo-500 text-xs"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
