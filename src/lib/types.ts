import { LucideIcon } from 'lucide-react';

export interface LinkItem {
  id: string;
  title: string;
  description?: string; // Added for Pro look
  url: string;
  iconName: string;
  accentColor?: string;
  isFeatured?: boolean; // Added for highlighted links
  category?: string; // Added for grouping
}

export interface ProfileData {
  name: string;
  username: string;
  bio: string;
  avatarUrl: string;
  status?: string; // e.g., "Available for hire"
  links: LinkItem[];
  socials: {
    platform: string;
    url: string;
    iconName: string;
  }[];
}
