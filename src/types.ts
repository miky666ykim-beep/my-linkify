export interface CustomLink {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  icon: string; // Lucide icon name
  active: boolean;
  pinned?: boolean;
  badge?: string;
  badgeColor?: string;
  animation?: 'none' | 'bounce' | 'pulse' | 'glow' | 'shimmer';
  clicksCount: number;
}

export interface SocialLink {
  id: string;
  platform: 'instagram' | 'facebook' | 'threads' | 'pinterest' | 'youtube' | 'twitter' | 'github' | 'linkedin' | 'tiktok' | 'spotify' | 'whatsapp' | 'telegram' | 'mail' | 'website' | string;
  url: string;
  enabled: boolean;
}

export interface Profile {
  id: string;
  handle: string;
  title: string;
  bio: string;
  avatarUrl: string;
  verified: boolean;
  showShareButton: boolean;
  socialLinks: SocialLink[];
  links: CustomLink[];
  themeId: string;
  customTheme?: Partial<ThemeConfig>;
}

export interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  bgType: 'solid' | 'gradient' | 'mesh' | 'dark';
  bgColor: string;
  bgGradient: string;
  fontFamily: string;
  buttonStyle: 'pill' | 'rounded' | 'square' | 'outline' | 'glass' | 'shadow' | 'retro';
  buttonBg: string;
  buttonTextColor: string;
  buttonBorderColor: string;
  buttonHoverBg: string;
  textColor: string;
  subtitleColor: string;
  accentColor: string;
  cardBlur?: boolean;
}

export interface AnalyticsEvent {
  id: string;
  linkId?: string;
  type: 'view' | 'click';
  timestamp: string; // ISO date string
  referrer: string;
  device: 'Mobile' | 'Desktop' | 'Tablet';
  country: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  totalClicks: number;
  ctr: number;
  viewsByDate: { date: string; views: number; clicks: number }[];
  topLinks: { title: string; clicks: number; url: string; percentage: number }[];
  devices: { name: string; value: number }[];
  referrers: { name: string; value: number }[];
}
