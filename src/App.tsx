import React, { useState, useEffect } from 'react';
import { Profile, AnalyticsEvent, ThemeConfig } from './types';
import { INITIAL_PROFILES, generateMockAnalytics } from './data/mockProfiles';
import { PRESET_THEMES } from './data/themes';

import { LinkEditor } from './components/LinkEditor';
import { ThemeSelector } from './components/ThemeSelector';
import { ProfileEditor } from './components/ProfileEditor';
import { PhonePreview } from './components/PhonePreview';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ShareModal } from './components/ShareModal';
import { VercelDeployGuideModal } from './components/VercelDeployGuideModal';

import { 
  Layers, Palette, User, BarChart2, Share2, Globe, Eye, Smartphone, 
  Sparkles, Download, Upload, Plus, ChevronDown, Check, RefreshCw
} from 'lucide-react';

export default function App() {
  // Profiles state with localStorage initialization
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    const saved = localStorage.getItem('linkify_profiles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PROFILES;
  });

  const [activeProfileId, setActiveProfileId] = useState<string>(() => {
    return profiles[0]?.id || 'alex-dev';
  });

  // Analytics events state
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>(() => {
    const saved = localStorage.getItem('linkify_analytics');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return generateMockAnalytics();
  });

  // Navigation tab state: 'links' | 'profile' | 'theme' | 'analytics' | 'preview_full'
  const [activeTab, setActiveTab] = useState<'links' | 'profile' | 'theme' | 'analytics' | 'preview_full'>('links');

  // Mobile layout view switch: 'editor' | 'preview'
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');

  // Modals state
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('linkify_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('linkify_analytics', JSON.stringify(analyticsEvents));
  }, [analyticsEvents]);

  // Active Profile
  const currentProfile = profiles.find((p) => p.id === activeProfileId) || profiles[0];

  // Helper to update current profile
  const handleUpdateCurrentProfile = (fields: Partial<Profile>) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === currentProfile.id ? { ...p, ...fields } : p))
    );
  };

  // Record a click on a link
  const handleRecordLinkClick = (linkId: string) => {
    const updatedLinks = currentProfile.links.map((link) =>
      link.id === linkId ? { ...link, clicksCount: (link.clicksCount || 0) + 1 } : link
    );
    handleUpdateCurrentProfile({ links: updatedLinks });

    const newEvent: AnalyticsEvent = {
      id: `evt-${Date.now()}-${Math.random()}`,
      linkId,
      type: 'click',
      timestamp: new Date().toISOString(),
      referrer: 'Preview / Direct',
      device: 'Mobile',
      country: 'Italia 🇮🇹',
    };
    setAnalyticsEvents((prev) => [newEvent, ...prev]);
  };

  // Simulate live traffic for analytics
  const handleSimulateTraffic = () => {
    const referrers = ['Instagram Bio', 'TikTok Profile', 'Direct / Link', 'Google Search', 'X (Twitter)', 'YouTube Description'];
    const devices: ('Mobile' | 'Desktop' | 'Tablet')[] = ['Mobile', 'Mobile', 'Desktop'];

    const newEvents: AnalyticsEvent[] = [];
    const now = new Date();

    // Add 10 random views
    for (let i = 0; i < 10; i++) {
      newEvents.push({
        id: `sim-v-${Date.now()}-${i}`,
        type: 'view',
        timestamp: now.toISOString(),
        referrer: referrers[Math.floor(Math.random() * referrers.length)],
        device: devices[Math.floor(Math.random() * devices.length)],
        country: 'Italia 🇮🇹',
      });
    }

    // Add 5 random clicks
    const availableLinkIds = currentProfile.links.map((l) => l.id);
    for (let j = 0; j < 5; j++) {
      const linkId = availableLinkIds[Math.floor(Math.random() * availableLinkIds.length)];
      newEvents.push({
        id: `sim-c-${Date.now()}-${j}`,
        type: 'click',
        linkId,
        timestamp: now.toISOString(),
        referrer: referrers[Math.floor(Math.random() * referrers.length)],
        device: devices[Math.floor(Math.random() * devices.length)],
        country: 'Italia 🇮🇹',
      });

      if (linkId) {
        const updated = currentProfile.links.map((l) =>
          l.id === linkId ? { ...l, clicksCount: (l.clicksCount || 0) + 1 } : l
        );
        handleUpdateCurrentProfile({ links: updated });
      }
    }

    setAnalyticsEvents((prev) => [...newEvents, ...prev]);
  };

  // Create new profile
  const handleCreateNewProfile = () => {
    const newId = `profile-${Date.now()}`;
    const newProfile: Profile = {
      id: newId,
      handle: `utente${Math.floor(Math.random() * 1000)}`,
      title: 'Nuovo Profilo Linkify',
      bio: 'Benvenuto sulla mia nuova pagina link personalizzata!',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      verified: false,
      showShareButton: true,
      themeId: 'minimal-dark',
      socialLinks: [
        { id: '1', platform: 'instagram', url: 'https://instagram.com', enabled: true },
        { id: '2', platform: 'website', url: 'https://example.com', enabled: true },
      ],
      links: [
        {
          id: `lnk-${Date.now()}-1`,
          title: '🌐 Il Mio Sito Web Ufficiale',
          subtitle: 'Scopri i miei servizi e articoli',
          url: 'https://example.com',
          icon: 'Globe',
          active: true,
          clicksCount: 0,
        },
      ],
    };

    setProfiles([newProfile, ...profiles]);
    setActiveProfileId(newId);
    setShowProfileDropdown(false);
  };

  // Reset demo data
  const handleResetData = () => {
    if (window.confirm('Vuoi ripristinare i profili di prova iniziali?')) {
      setProfiles(INITIAL_PROFILES);
      setActiveProfileId(INITIAL_PROFILES[0].id);
      setAnalyticsEvents(generateMockAnalytics());
    }
  };

  // Full Screen Preview Mode Rendering
  if (activeTab === 'preview_full') {
    return (
      <div className="relative min-h-screen">
        {/* Floating Exit Button */}
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setActiveTab('links')}
            className="bg-zinc-900/90 hover:bg-zinc-900 text-white border border-zinc-700 text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md flex items-center gap-2 transition cursor-pointer"
          >
            ← Torna al Pannello di Controllo
          </button>
        </div>

        <PhonePreview
          profile={currentProfile}
          customTheme={currentProfile.customTheme}
          onLinkClick={handleRecordLinkClick}
          onShareClick={() => setShowShareModal(true)}
          isFullView={true}
        />

        {showShareModal && (
          <ShareModal profile={currentProfile} onClose={() => setShowShareModal(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <header className="bg-zinc-900/90 border-b border-zinc-800/80 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 font-bold text-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-2">
                <span>Linkify</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hidden sm:inline-block">
                  Linktree Alt
                </span>
              </h1>
            </div>

            {/* Profile Switcher Dropdown */}
            <div className="relative ml-2">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-xl px-2.5 py-1.5 text-xs text-zinc-200 transition cursor-pointer"
              >
                <img
                  src={currentProfile.avatarUrl}
                  alt=""
                  className="w-4 h-4 rounded-full object-cover"
                />
                <span className="font-medium max-w-[100px] sm:max-w-[140px] truncate">
                  @{currentProfile.handle}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {showProfileDropdown && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in duration-150">
                  <div className="text-[10px] uppercase font-bold text-zinc-500 px-2.5 py-1">
                    I Miei Profili ({profiles.length})
                  </div>
                  <div className="space-y-1">
                    {profiles.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setActiveProfileId(p.id);
                          setShowProfileDropdown(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition cursor-pointer ${
                          p.id === currentProfile.id
                            ? 'bg-indigo-600/20 text-indigo-300 font-semibold'
                            : 'hover:bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <img src={p.avatarUrl} alt="" className="w-5 h-5 rounded-full object-cover" />
                          <span className="truncate">@{p.handle}</span>
                        </div>
                        {p.id === currentProfile.id && <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-zinc-800 mt-2 pt-2">
                    <button
                      onClick={handleCreateNewProfile}
                      className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-medium text-indigo-400 hover:bg-indigo-500/10 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Crea Nuovo Profilo</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Bar Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs">
            <button
              onClick={() => setActiveTab('links')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer ${
                activeTab === 'links' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Link ({currentProfile.links.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer ${
                activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profilo</span>
            </button>

            <button
              onClick={() => setActiveTab('theme')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer ${
                activeTab === 'theme' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Design & Temi</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer ${
                activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <BarChart2 className="w-4 h-4 text-emerald-400" />
              <span>Analytics</span>
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('preview_full')}
              className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl border border-zinc-800 transition text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              title="Vedi Pagina Intera"
            >
              <Eye className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Anteprima Full</span>
            </button>

            <button
              onClick={() => setShowShareModal(true)}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/20 transition text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Condividi</span>
            </button>

            <button
              onClick={() => setShowDeployModal(true)}
              className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded-xl transition text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              title="Deploy su Vercel & GitHub"
            >
              <Globe className="w-4 h-4 text-amber-400" />
              <span className="hidden lg:inline">Deploy Vercel</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden flex border-t border-zinc-800 bg-zinc-900 px-2 py-1.5 overflow-x-auto gap-1 text-xs">
          <button
            onClick={() => setActiveTab('links')}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium ${
              activeTab === 'links' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Link
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium ${
              activeTab === 'profile' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Profilo
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium ${
              activeTab === 'theme' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Temi
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium ${
              activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Analytics
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Active Editor View */}
        <div className={`lg:col-span-7 space-y-6 ${mobileView === 'preview' ? 'hidden lg:block' : 'block'}`}>
          {activeTab === 'links' && (
            <LinkEditor
              links={currentProfile.links}
              onUpdateLinks={(newLinks) => handleUpdateCurrentProfile({ links: newLinks })}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileEditor
              profile={currentProfile}
              onUpdateProfile={handleUpdateCurrentProfile}
            />
          )}

          {activeTab === 'theme' && (
            <ThemeSelector
              currentThemeId={currentProfile.themeId}
              customTheme={currentProfile.customTheme}
              onSelectTheme={(themeId) => handleUpdateCurrentProfile({ themeId, customTheme: undefined })}
              onUpdateCustomTheme={(customProps) =>
                handleUpdateCurrentProfile({
                  customTheme: { ...currentProfile.customTheme, ...customProps },
                })
              }
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsDashboard
              events={analyticsEvents}
              profile={currentProfile}
              onSimulateTraffic={handleSimulateTraffic}
            />
          )}
        </div>

        {/* Right Side: Live Phone Preview Mockup */}
        <div className={`lg:col-span-5 lg:sticky lg:top-20 flex flex-col items-center justify-center ${mobileView === 'editor' ? 'hidden lg:flex' : 'flex'}`}>
          <div className="w-full flex items-center justify-between mb-3 text-xs text-zinc-400 px-2">
            <span className="flex items-center gap-1.5 font-medium">
              <Smartphone className="w-4 h-4 text-indigo-400" /> Anteprima Live Telefono
            </span>
            <button
              onClick={handleResetData}
              className="text-zinc-500 hover:text-zinc-300 flex items-center gap-1 text-[11px] transition cursor-pointer"
              title="Reset ai dati iniziali"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Dati</span>
            </button>
          </div>

          <PhonePreview
            profile={currentProfile}
            customTheme={currentProfile.customTheme}
            onLinkClick={handleRecordLinkClick}
            onShareClick={() => setShowShareModal(true)}
          />
        </div>
      </main>

      {/* Mobile Sticky Switcher Bar */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-1 rounded-full shadow-2xl flex items-center gap-1 text-xs">
        <button
          onClick={() => setMobileView('editor')}
          className={`px-4 py-2 rounded-full font-medium transition ${
            mobileView === 'editor' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
          }`}
        >
          Pannello
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`px-4 py-2 rounded-full font-medium transition ${
            mobileView === 'preview' ? 'bg-indigo-600 text-white' : 'text-zinc-400'
          }`}
        >
          Telefono Live
        </button>
      </div>

      {/* Modals */}
      {showShareModal && (
        <ShareModal profile={currentProfile} onClose={() => setShowShareModal(false)} />
      )}

      {showDeployModal && (
        <VercelDeployGuideModal profile={currentProfile} onClose={() => setShowDeployModal(false)} />
      )}
    </div>
  );
}
