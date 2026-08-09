import { Profile, AnalyticsEvent } from '../types';

export const INITIAL_PROFILES: Profile[] = [
  {
    id: 'alex-dev',
    handle: 'alexrossi',
    title: 'Alex Rossi ⚡',
    bio: 'Full-Stack Developer, Content Creator & Tech Maker. Condivido tutorial su React, AI e Produttività.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    verified: true,
    showShareButton: true,
    themeId: 'bento-grid',
    socialLinks: [
      { id: '1', platform: 'youtube', url: 'https://youtube.com', enabled: true },
      { id: '2', platform: 'github', url: 'https://github.com', enabled: true },
      { id: '3', platform: 'twitter', url: 'https://twitter.com', enabled: true },
      { id: '4', platform: 'instagram', url: 'https://instagram.com', enabled: true },
      { id: '5', platform: 'linkedin', url: 'https://linkedin.com', enabled: true },
    ],
    links: [
      {
        id: 'lnk-1',
        title: '🚀 Corso React & Next.js 2026 (Sconto 30%)',
        subtitle: 'Impara a costruire web app full-stack da zero',
        url: 'https://example.com/corso-react',
        icon: 'Sparkles',
        active: true,
        pinned: true,
        badge: 'OFFERTA',
        badgeColor: '#ef4444',
        animation: 'bounce',
        clicksCount: 342,
      },
      {
        id: 'lnk-2',
        title: '💻 Il mio Portfolio & Progetti Open Source',
        subtitle: 'Guarda le mie ultime demo e repository GitHub',
        url: 'https://example.com/portfolio',
        icon: 'Code',
        active: true,
        clicksCount: 218,
      },
      {
        id: 'lnk-3',
        title: '🎙️ Tech Life Podcast (Episodio #42)',
        subtitle: 'Ascolta su Spotify ed Apple Podcasts',
        url: 'https://spotify.com',
        icon: 'Mic',
        active: true,
        badge: 'NUOVO',
        badgeColor: '#10b981',
        animation: 'pulse',
        clicksCount: 156,
      },
      {
        id: 'lnk-4',
        title: '📩 Newsletter "Codice & Futuro"',
        subtitle: 'Consigli di carriera dev e risorse settimanali gratuite',
        url: 'https://example.com/newsletter',
        icon: 'Mail',
        active: true,
        clicksCount: 189,
      },
      {
        id: 'lnk-5',
        title: '☕ Offrimi un Caffè (Supporta il canale)',
        subtitle: 'Un piccolo gesto per aiutarmi a creare altri contenuti gratuiti',
        url: 'https://ko-fi.com',
        icon: 'Coffee',
        active: true,
        clicksCount: 94,
      },
    ],
  },
  {
    id: 'elena-design',
    handle: 'elenamoretti',
    title: 'Elena Moretti ✨',
    bio: 'Senior UX/UI Designer & Content Creator. AI-driven design & visual storytelling.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    verified: true,
    showShareButton: true,
    themeId: 'aesthetic-cream',
    socialLinks: [
      { id: '1', platform: 'instagram', url: 'https://instagram.com', enabled: true },
      { id: '2', platform: 'tiktok', url: 'https://tiktok.com', enabled: true },
      { id: '3', platform: 'website', url: 'https://example.com', enabled: true },
    ],
    links: [
      {
        id: 'lnk-e1',
        title: '🎨 Figma Design System Template',
        subtitle: '100+ componenti reattivi per velocizzare il tuo workflow',
        url: 'https://figma.com',
        icon: 'Palette',
        active: true,
        pinned: true,
        badge: 'POPULAR',
        badgeColor: '#8b5cf6',
        animation: 'shimmer',
        clicksCount: 480,
      },
      {
        id: 'lnk-e2',
        title: '📅 Prenota 1:1 Mentorship Session',
        subtitle: 'Revisione portfolio UX e consigli di carriera',
        url: 'https://cal.com',
        icon: 'Calendar',
        active: true,
        clicksCount: 132,
      },
      {
        id: 'lnk-e3',
        title: '📷 I miei Preset Lightroom "Warm Sunset"',
        subtitle: 'Dai un tocco caldo ed editoriale alle tue foto',
        url: 'https://example.com/presets',
        icon: 'Camera',
        active: true,
        clicksCount: 210,
      },
    ],
  },
  {
    id: 'caffe-roma',
    handle: 'cafferoma',
    title: 'Caffè Roma Artisan ☕',
    bio: 'Torrefazione artigianale, specialty coffee e bistrot nel cuore di Roma. Aperto tutti i giorni 07:00 - 20:00.',
    avatarUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=400&q=80',
    verified: false,
    showShareButton: true,
    themeId: 'emerald-luxury',
    socialLinks: [
      { id: '1', platform: 'instagram', url: 'https://instagram.com', enabled: true },
      { id: '2', platform: 'whatsapp', url: 'https://wa.me/3900000000', enabled: true },
      { id: '3', platform: 'website', url: 'https://example.com', enabled: true },
    ],
    links: [
      {
        id: 'lnk-c1',
        title: '📖 Consulta il Menù del Giorno',
        subtitle: 'Specialty coffee, dolci fatti in casa e colazioni salate',
        url: 'https://example.com/menu.pdf',
        icon: 'BookOpen',
        active: true,
        pinned: true,
        clicksCount: 620,
      },
      {
        id: 'lnk-c2',
        title: '🛵 Ordina Delivery con Deliveroo',
        subtitle: 'Consegna rapida a casa o in ufficio',
        url: 'https://deliveroo.com',
        icon: 'ShoppingBag',
        active: true,
        clicksCount: 310,
      },
      {
        id: 'lnk-c3',
        title: '📍 Dove Siamo & Indicazioni Mappe',
        subtitle: 'Via del Corso 124, Roma (RM)',
        url: 'https://maps.google.com',
        icon: 'MapPin',
        active: true,
        clicksCount: 415,
      },
    ],
  }
];

// Generate realistic mock analytics history for the past 14 days
export function generateMockAnalytics(): AnalyticsEvent[] {
  const events: AnalyticsEvent[] = [];
  const linkIds = ['lnk-1', 'lnk-2', 'lnk-3', 'lnk-4', 'lnk-5'];
  const referrers = ['Instagram Bio', 'TikTok Profile', 'Direct / Link', 'Google Search', 'X (Twitter)', 'YouTube Description'];
  const devices: ('Mobile' | 'Desktop' | 'Tablet')[] = ['Mobile', 'Mobile', 'Mobile', 'Desktop', 'Desktop', 'Tablet'];
  const countries = ['Italia 🇮🇹', 'Italia 🇮🇹', 'Italia 🇮🇹', 'Svizzera 🇨🇭', 'Spagna 🇪🇸', 'Regno Unito 🇬🇧', 'Stati Uniti 🇺🇸'];

  const now = new Date();

  for (let i = 13; i >= 0; i--) {
    const dayDate = new Date(now);
    dayDate.setDate(dayDate.getDate() - i);

    // Random views per day (between 40 and 120)
    const dailyViews = Math.floor(Math.random() * 80) + 40;
    for (let v = 0; v < dailyViews; v++) {
      const time = new Date(dayDate);
      time.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
      events.push({
        id: `evt-v-${i}-${v}`,
        type: 'view',
        timestamp: time.toISOString(),
        referrer: referrers[Math.floor(Math.random() * referrers.length)],
        device: devices[Math.floor(Math.random() * devices.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
      });
    }

    // Random clicks per day (between 20 and 65)
    const dailyClicks = Math.floor(Math.random() * 45) + 20;
    for (let c = 0; c < dailyClicks; c++) {
      const time = new Date(dayDate);
      time.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
      events.push({
        id: `evt-c-${i}-${c}`,
        type: 'click',
        linkId: linkIds[Math.floor(Math.random() * linkIds.length)],
        timestamp: time.toISOString(),
        referrer: referrers[Math.floor(Math.random() * referrers.length)],
        device: devices[Math.floor(Math.random() * devices.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
      });
    }
  }

  return events;
}
