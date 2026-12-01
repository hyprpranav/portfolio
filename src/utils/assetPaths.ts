/**
 * Utility functions for resolving and encoding static asset paths.
 */

export function encodeAssetPath(path: string): string {
  if (!path) return '';
  const normalized = path.replace(/\\/g, '/');
  const segments = normalized.split('/');
  const encodedSegments = segments.map((seg) => {
    if (seg.includes(':')) return seg;
    return encodeURIComponent(seg);
  });
  const encoded = encodedSegments.join('/');
  return encoded.startsWith('/') ? encoded : `/${encoded}`;
}

export const ASSET_FOLDERS = {
  ESSENTIALS: '/images/My Essentials',
  PROJECTS: '/images/My Projects',
  CERTIFICATES: '/images/My Certificates',
  ACHIEVEMENTS: '/images/My Achievements',
  EVENTS: '/images/My Events',
} as const;

export const DEFAULT_PROFILE_IMAGE = `${ASSET_FOLDERS.ESSENTIALS}/profile.jpg`;
export const HERO_CUTOUT_IMAGE = `${ASSET_FOLDERS.ESSENTIALS}/hero-cutout.png`;
export const HERO_PC_BG = `${ASSET_FOLDERS.ESSENTIALS}/hero-pc-bg.png`;
export const HERO_PHONE_BG = `${ASSET_FOLDERS.ESSENTIALS}/hero-phone-bg.png`;
export const RESUME_PATH = '/resume.pdf';
