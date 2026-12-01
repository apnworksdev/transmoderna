import { SITE_MENU_FALLBACK_LINKS } from '@repo/shared';
import { defineMiddleware } from 'astro:middleware';
import { isSiteMenuEnabled } from './lib/sanity';

/** Work, Exhibitions, Portfolio, Podcasts, and About stay unreachable until “Show menu pages” is on. */
const HIDDEN_MENU_PREFIXES = SITE_MENU_FALLBACK_LINKS.map((link) => link.href);

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isHiddenSection = HIDDEN_MENU_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  // Local dev only: PREVIEW_HIDDEN_SECTIONS=true in apps/web/.env shows these pages without touching Sanity.
  const devPreview = import.meta.env.DEV && import.meta.env.PREVIEW_HIDDEN_SECTIONS === 'true';

  if (!isHiddenSection || devPreview || (await isSiteMenuEnabled())) {
    return next();
  }

  return context.redirect('/');
});
