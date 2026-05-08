// Single source of truth for site identity.
// Swap SITE_URL after registering the real domain. All meta tags,
// sitemap, OG, and canonical links pull from here.

export const SITE_URL = 'https://example.com';
export const SITE_NAME = 'MapleAhead';
export const SITE_TAGLINE = 'KMS→GMS roadmap, Hexa Matrix planner, and weekly bossing ROI for MapleStory';
export const SITE_DESCRIPTION =
  'Track which MapleStory content has shipped in KMS but not yet in GMS, plan your Hexa Matrix order, and run a weekly bossing checklist tuned for long-term power per minute.';
export const SITE_LOCALE = 'en_US';
export const SITE_TWITTER = ''; // set when claimed
export const SITE_AUTHOR = 'MapleAhead';

// Game patch snapshot — update these each time GMS or KMS ships fresh content.
// GMS lags KMS by ~6 months on average; we track both versions and the active codename.
export const GMS_PATCH = '247';
export const GMS_PATCH_NAME = 'Assemble';
export const KMS_PATCH = '1.2.412';
export const KMS_PATCH_NAME = 'Crown';
export const SNAPSHOT_DATE = '2026-05-08';

// Feature flags.
export const ADSENSE_CLIENT = ''; // e.g. 'ca-pub-1234567890'; empty = disabled
export const PLAUSIBLE_DOMAIN = ''; // optional analytics
