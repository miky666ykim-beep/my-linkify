import React, { useState } from 'react';
import { Profile, ThemeConfig } from '../types';
import { PRESET_THEMES } from '../data/themes';
import { DynamicIcon } from './IconPicker';
import { BadgeCheck, Share2, Pin, Sparkles, ExternalLink } from 'lucide-react';

interface PhonePreviewProps {
  profile: Profile;
  customTheme?: Partial<ThemeConfig>;
  onLinkClick?: (linkId: string) => void;
  onShareClick?: () => void;
  isFullView?: boolean;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({
  profile,
  customTheme = {},
  onLinkClick,
  onShareClick,
  isFullView = false,
}) => {
  const activePreset = PRESET_THEMES.find((t) => t.id === profile.themeId) || PRESET_THEMES[0];
  const theme: ThemeConfig = { ...activePreset, ...customTheme };
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCustomLinkClick = (e: React.MouseEvent, linkId: string, url: string) => {
    e.preventDefault();
    if (onLinkClick) {
      onLinkClick(linkId);
    }
    setToastMessage('📈 Click registrato negli Analytics!');
    setTimeout(() => setToastMessage(null), 2500);

    // Open link in new tab if valid
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  // Determine button styles based on theme configuration
  const getButtonShapeClass = () => {
    switch (theme.buttonStyle) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-none';
      case 'outline':
        return 'rounded-xl border-2';
      case 'glass':
        return 'rounded-2xl backdrop-blur-md border';
      case 'retro':
        return 'rounded-none border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';
      case 'shadow':
        return 'rounded-xl shadow-lg border';
      case 'rounded':
      default:
        return 'rounded-2xl border';
    }
  };

  const activeLinks = profile.links.filter((l) => l.active);
  // Sort pinned links first
  const sortedLinks = [...activeLinks].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 font-sans ${
        isFullView ? 'min-h-screen w-full' : 'w-full max-w-[380px] h-[720px] rounded-[42px] border-[10px] border-zinc-900 shadow-2xl ring-1 ring-white/10'
      }`}
      style={{
        fontFamily: theme.fontFamily,
        backgroundColor: theme.bgColor,
        color: theme.textColor,
      }}
    >
      {/* Background Gradient overlay if applicable */}
      {theme.bgType === 'gradient' && (
        <div className={`absolute inset-0 ${theme.bgGradient} opacity-90`} />
      )}

      {/* Bento Grid background pattern overlay if bento theme */}
      {theme.id === 'bento-grid' && (
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
      )}

      {/* Screen Frame Content Wrapper */}
      <div className="relative z-10 h-full overflow-y-auto px-5 py-8 custom-scrollbar flex flex-col justify-between">
        <div className="space-y-6">
          {/* Header Action Bar */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-full bg-black/20 backdrop-blur-md border border-white/10 opacity-80">
              @{profile.handle || 'linkify'}
            </span>

            {profile.showShareButton && (
              <button
                onClick={onShareClick}
                className="p-2 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 transition cursor-pointer"
                title="Condividi Profilo"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Profile Header (Avatar, Name, Bio) */}
          <div className="text-center space-y-3">
            <div className="relative inline-block">
              <img
                src={profile.avatarUrl}
                alt={profile.title}
                className="w-24 h-24 rounded-full object-cover mx-auto ring-4 ring-white/20 shadow-xl"
              />
              {profile.verified && (
                <div className="absolute bottom-0 right-0 bg-sky-500 text-white p-1 rounded-full shadow-md" title="Profilo Verificato">
                  <BadgeCheck className="w-4 h-4 fill-sky-500 text-white" />
                </div>
              )}
            </div>

            <div>
              <h1 className="text-xl font-bold flex items-center justify-center gap-1.5 leading-tight">
                <span>{profile.title}</span>
              </h1>
              <p className="text-xs opacity-80 mt-1.5 max-w-xs mx-auto leading-relaxed" style={{ color: theme.subtitleColor }}>
                {profile.bio}
              </p>
            </div>

            {/* Social Header Icons */}
            {profile.socialLinks.some((s) => s.enabled) && (
              <div className="flex items-center justify-center gap-2.5 pt-2 flex-wrap">
                {profile.socialLinks
                  .filter((s) => s.enabled)
                  .map((social) => {
                    const iconMap: Record<string, string> = {
                      instagram: 'Instagram',
                      facebook: 'Facebook',
                      threads: 'Threads',
                      pinterest: 'Pinterest',
                      youtube: 'Youtube',
                      twitter: 'Twitter',
                      github: 'Github',
                      linkedin: 'Linkedin',
                      tiktok: 'Video',
                      whatsapp: 'MessageCircle',
                      telegram: 'Send',
                      spotify: 'Music',
                      mail: 'Mail',
                      website: 'Globe',
                    };
                    const iconName = iconMap[social.platform.toLowerCase()] || social.platform;

                    return (
                      <a
                        key={social.id}
                        href={social.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 transition hover:scale-110 flex items-center justify-center"
                        title={social.platform}
                      >
                        <DynamicIcon name={iconName} className="w-4 h-4" />
                      </a>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Links Container */}
          <div className={theme.id === 'bento-grid' ? "grid grid-cols-1 gap-2.5 pt-2" : "space-y-3 pt-2"}>
            {sortedLinks.map((link) => {
              // Animation class
              let animClass = '';
              if (link.animation === 'bounce') animClass = 'animate-bounce';
              else if (link.animation === 'pulse') animClass = 'animate-pulse';
              else if (link.animation === 'glow') animClass = 'shadow-lg shadow-indigo-500/30 ring-2 ring-indigo-400';

              const isBento = theme.id === 'bento-grid';
              const bentoStyle = isBento
                ? link.pinned
                  ? 'bg-zinc-900/90 border-indigo-500/40 hover:border-indigo-400 shadow-lg shadow-indigo-950/30 rounded-2xl p-4 border backdrop-blur-xl'
                  : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 rounded-2xl p-3.5 border backdrop-blur-md'
                : '';

              return (
                <a
                  key={link.id}
                  href={link.url}
                  onClick={(e) => handleCustomLinkClick(e, link.id, link.url)}
                  className={`relative group w-full flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer ${
                    isBento ? bentoStyle : `${getButtonShapeClass()} p-3.5`
                  } ${animClass}`}
                  style={
                    !isBento
                      ? {
                          backgroundColor: theme.buttonBg,
                          color: theme.buttonTextColor,
                          borderColor: theme.buttonBorderColor,
                        }
                      : {}
                  }
                >
                  {/* Left Icon & Badge */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2.5 rounded-xl shrink-0 ${isBento ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-black/10'}`}>
                      <DynamicIcon name={link.icon} className="w-5 h-5" />
                    </div>

                    <div className="text-left min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm truncate leading-snug">
                          {link.title}
                        </span>
                        {link.pinned && (
                          <Pin className="w-3 h-3 rotate-45 shrink-0 text-indigo-400" />
                        )}
                      </div>
                      {link.subtitle && (
                        <p className="text-[11px] opacity-75 truncate mt-0.5 font-normal">
                          {link.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Badge & External Arrow */}
                  <div className="flex items-center gap-2 shrink-0">
                    {link.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-wider">
                        {link.badge}
                      </span>
                    )}
                    <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </a>
              );
            })}

            {sortedLinks.length === 0 && (
              <div className="text-center py-10 opacity-60 text-xs">
                Nessun link attivo visibile.
              </div>
            )}
          </div>
        </div>

        {/* Footer Brand Credit */}
        <div className="text-center pt-8 pb-2">
          <a
            href="#"
            className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider opacity-70 hover:opacity-100 transition"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Creato con Linkify</span>
          </a>
        </div>
      </div>

      {/* Floating Click Toast */}
      {toastMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-zinc-900 border border-zinc-700 text-white text-xs font-semibold px-3.5 py-2 rounded-full shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
