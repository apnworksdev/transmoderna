import {
  ABOUT_DOCUMENT_ID,
  EXHIBITIONS_PAGE_DOCUMENT_ID,
  HOME_DOCUMENT_ID,
  PODCAST_PAGE_DOCUMENT_ID,
  PORTFOLIO_PAGE_DOCUMENT_ID,
  SITE_FOOTER_DOCUMENT_ID,
  SITE_HEADER_DOCUMENT_ID,
  WORK_PAGE_DOCUMENT_ID,
  youtubeVideoId
} from '@repo/shared';
import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';
import type { PortableTextBlock } from '@portabletext/types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION ?? '2025-08-15';

const imageBuilder =
  projectId && dataset ? createImageUrlBuilder({ projectId, dataset }) : null;

export type SanityImageWithAlt = SanityImageSource & {
  alt?: string;
  asset?: {
    url?: string;
    mimeType?: string;
  };
};

export type VimeoVideo = {
  url?: string;
  title?: string;
  description?: PortableTextBlock[];
};

export type WorkMedia = {
  url?: string;
  youtubeUrl?: string;
  youtubeId?: string;
  videoSrc?: string;
  videoPoster?: string;
  poster?: SanityImageWithAlt;
  image?: SanityImageWithAlt;
  footnote?: string;
};

export type SiteMenuLink = {
  label: string;
  href: string;
  image?: SanityImageWithAlt | null;
};

export type SiteHeaderDocument = {
  logo?: SanityImageWithAlt;
  showMenu?: boolean;
  menuLinks?: SiteMenuLink[];
};

export type SiteFooterLink = {
  label: string;
  href: string;
  external: boolean;
};

export type LegalPageDocument = {
  title?: string;
  body?: PortableTextBlock[];
};

export type HomeDocument = {
  introText?: string;
  logo?: SanityImageWithAlt;
};

export type WorkDocument = {
  _id: string;
  title?: string;
  year?: number;
  displayYear?: string;
  description?: string;
  media?: WorkMedia[];
  sortOrder?: number;
};

export type WorkPageClient = {
  name?: string;
};

export type WorkPageDocument = {
  backgroundImage?: SanityImageWithAlt;
  clients?: WorkPageClient[];
  works?: WorkDocument[];
};

export type ArtistDocument = {
  _id: string;
  name?: string;
  country?: string;
};

export type ExhibitionMedia = {
  kind?: 'image' | 'video';
  image?: SanityImageWithAlt;
  videoUrl?: string;
  youtubeUrl?: string;
  youtubeId?: string;
  videoSrc?: string;
};

export type ExhibitionText = {
  title?: string;
  content?: string;
  footnote?: string;
};

export type ExhibitionColumn = {
  contentType?: 'empty' | 'media' | 'text';
  media?: ExhibitionMedia;
  text?: ExhibitionText;
};

export type ExhibitionContentBlock =
  | {
      _type: 'exhibitionFullImageBlock';
      _key: string;
      media?: ExhibitionMedia;
    }
  | {
      _type: 'exhibitionTwoColumnBlock';
      _key: string;
      left?: ExhibitionColumn;
      right?: ExhibitionColumn;
    }
  | {
      _type: 'exhibitionLinkBlock';
      _key: string;
      title?: string;
      description?: string;
      url?: string;
      display?: 'embed' | 'link';
      buttonLabel?: string;
      previewImage?: SanityImageWithAlt;
      openIn?: 'page' | 'newTab' | 'sameTab';
    };

export type ExhibitionDocument = {
  _id: string;
  title?: string;
  slug?: { current?: string };
  thumbnailImage?: SanityImageWithAlt;
  fullImage?: SanityImageWithAlt;
  tags?: string[];
  location?: string;
  year?: number;
  displayYear?: string;
  artists?: ArtistDocument[];
  content?: ExhibitionContentBlock[];
};

export type ExhibitionsPageDocument = {
  thumbnailBackgroundImage?: SanityImageWithAlt;
  fullBackgroundImage?: SanityImageWithAlt;
  singleBackgroundImage?: SanityImageWithAlt;
  exhibitions?: ExhibitionDocument[];
};

export type PortfolioItemDocument = {
  _id: string;
  title?: string;
  slug?: { current?: string };
  subtitle?: string;
  year?: number;
  displayYear?: string;
  thumbnailImage?: SanityImageWithAlt;
  media?: WorkMedia[];
  sortOrder?: number;
};

export type PortfolioPageDocument = {
  backgroundImage?: SanityImageWithAlt;
  portfolioItems?: PortfolioItemDocument[];
};

export type PodcastDocument = {
  _id: string;
  title?: string;
  podcaster?: string;
  number?: number;
  slug?: { current?: string };
  publishDate?: string;
  audioFileUrl?: string;
  playerBackgroundImage?: SanityImageWithAlt;
  sortOrder?: number;
};

export type PodcastPageDocument = {
  backgroundImage?: SanityImageWithAlt;
  podcasts?: PodcastDocument[];
};

export type TeamMember = {
  name?: string;
  position?: string;
  country?: string;
  description?: PortableTextBlock[];
  image?: SanityImageWithAlt;
};

export type ConnectLink = {
  label?: string;
  url?: string;
};

export type AboutDocument = {
  description?: PortableTextBlock[];
  teamMembers?: TeamMember[];
  contact?: {
    heading?: string;
    links?: ConnectLink[];
  };
  connect?: {
    heading?: string;
    links?: ConnectLink[];
  };
};

export function urlForSanityImage(
  source: SanityImageSource | null | undefined,
  options: { width: number; height?: number; quality?: number } = { width: 800 }
): string | undefined {
  if (!imageBuilder || source == null) {
    return undefined;
  }

  const asset =
    source && typeof source === 'object' && 'asset' in source
      ? (source as SanityImageWithAlt).asset
      : undefined;

  if (asset?.mimeType === 'image/svg+xml' && asset.url) {
    return asset.url;
  }

  try {
    let chain = imageBuilder
      .image(source)
      .auto('format')
      .width(options.width)
      .quality(options.quality ?? 82);
    if (options.height != null) {
      chain = chain.height(options.height);
    }
    return chain.url();
  } catch {
    return undefined;
  }
}

export function imageAlt(
  image: SanityImageWithAlt | null | undefined,
  fallback: string
): string {
  const alt = image && typeof image === 'object' && 'alt' in image ? image.alt : undefined;
  return typeof alt === 'string' && alt.trim() ? alt.trim() : fallback;
}

export { resolveVimeoVideo, resolveVimeoVideoSrc, vimeoEmbedUrl } from './vimeo';

const readToken = import.meta.env.SANITY_API_READ_TOKEN?.trim();

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      token: readToken || undefined,
      useCdn: !readToken,
      perspective: readToken ? 'published' : undefined
    })
  : null;

export const sanityClient = client;

async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown>,
  fallback: T,
  options?: { rethrow?: boolean }
): Promise<T> {
  if (!client) {
    return fallback;
  }

  try {
    return await client.fetch<T>(query, params);
  } catch (error) {
    console.error('[sanity] fetch failed:', error);
    if (options?.rethrow) {
      throw error;
    }
    return fallback;
  }
}

export async function getHome(): Promise<HomeDocument | null> {
  if (!client) {
    return null;
  }
  return sanityFetch<HomeDocument | null>(
    `*[_type == "home" && _id == $id][0]{
      introText,
      logo { ..., alt, asset->{ url, mimeType } }
    }`,
    { id: HOME_DOCUMENT_ID },
    null
  );
}

const siteHeaderImageProjection = `{
  ...,
  alt,
  asset->{ url, mimeType }
}`;

/** True only when the Header document has “Show menu pages” turned on. */
export async function isSiteMenuEnabled(): Promise<boolean> {
  if (!client) {
    return false;
  }
  const showMenu = await sanityFetch<boolean>(
    `coalesce(*[_type == "siteHeader" && _id == $id][0].showMenu, false)`,
    { id: SITE_HEADER_DOCUMENT_ID },
    false
  );
  return showMenu === true;
}

const FOOTER_PAGE_HREFS: Record<string, string> = {
  home: '/',
  shop: '/shop',
  workPage: '/work',
  exhibitionsPage: '/exhibitions',
  portfolioPage: '/portfolio',
  podcastPage: '/podcasts',
  about: '/about'
};

const FOOTER_PAGE_LABELS: Record<string, string> = {
  home: 'Home',
  shop: 'Shop',
  workPage: 'Work',
  exhibitionsPage: 'Exhibitions',
  portfolioPage: 'Portfolio',
  podcastPage: 'Podcasts',
  about: 'About'
};

type FooterLinkPage = {
  _type?: string;
  title?: string;
  slug?: string;
  productTitle?: string;
  handle?: string;
};

type FooterLinkRecord = {
  linkType?: string;
  label?: string;
  url?: string;
  page?: FooterLinkPage | null;
};

function footerPageHref(page: FooterLinkPage): string | null {
  const type = page._type;
  if (!type) return null;
  if (type === 'product') {
    return page.handle ? `/shop/${page.handle}` : null;
  }
  if (FOOTER_PAGE_HREFS[type]) return FOOTER_PAGE_HREFS[type];

  const slug = page.slug?.trim();
  if (!slug) return null;
  if (type === 'legalPage') return `/legal/${slug}`;
  if (type === 'exhibition') return `/exhibitions/${slug}`;
  if (type === 'portfolioItem') return `/portfolio/${slug}`;
  if (type === 'podcast') return `/podcasts/${slug}`;
  return null;
}

function footerLinkLabel(link: FooterLinkRecord, page: FooterLinkPage | null): string | null {
  const custom = link.label?.trim();
  if (custom) return custom;
  if (!page) return null;
  if (page._type === 'product' && page.productTitle?.trim()) return page.productTitle.trim();
  if (page.title?.trim()) return page.title.trim();
  return page._type ? (FOOTER_PAGE_LABELS[page._type] ?? null) : null;
}

export async function getSiteFooterLinks(): Promise<SiteFooterLink[]> {
  if (!client) return [];

  const footer = await sanityFetch<{ links?: FooterLinkRecord[] | null } | null>(
    `*[_type == "siteFooter" && _id == $id][0]{
      links[]{
        linkType,
        label,
        url,
        page->{
          _type,
          title,
          "slug": slug.current,
          "productTitle": store.title,
          "handle": store.slug.current
        }
      }
    }`,
    { id: SITE_FOOTER_DOCUMENT_ID },
    null
  );

  const links = footer?.links ?? [];
  const resolved: SiteFooterLink[] = [];

  for (const link of links) {
    if (link.linkType === 'external') {
      const href = link.url?.trim();
      const label = link.label?.trim();
      if (!href || !label) continue;
      resolved.push({ label, href, external: true });
      continue;
    }

    const page = link.page;
    if (!page) continue;
    const href = footerPageHref(page);
    const label = footerLinkLabel(link, page);
    if (!href || !label) continue;
    resolved.push({ label, href, external: false });
  }

  return resolved;
}

export async function getLegalPage(slug: string): Promise<LegalPageDocument | null> {
  if (!client) return null;
  const trimmed = slug.trim();
  if (!trimmed) return null;

  return sanityFetch<LegalPageDocument | null>(
    `*[_type == "legalPage" && slug.current == $slug][0]{
      title,
      body
    }`,
    { slug: trimmed },
    null
  );
}

export async function getSiteHeader(): Promise<SiteHeaderDocument | null> {
  if (!client) {
    return null;
  }
  return sanityFetch<SiteHeaderDocument | null>(
    `*[_type == "siteHeader" && _id == $id][0]{
      logo ${siteHeaderImageProjection},
      showMenu,
      menuLinks[]{
        label,
        href,
        image ${siteHeaderImageProjection}
      }
    }`,
    { id: SITE_HEADER_DOCUMENT_ID },
    null
  );
}

const workDocumentProjection = `{
  _id,
  title,
  year,
  displayYear,
  description,
  media[]{
    url,
    youtubeUrl,
    footnote,
    poster { ..., alt, asset->{ url, mimeType } },
    image { ..., alt, asset->{ url, mimeType } }
  },
  sortOrder
}`;

async function withResolvedWorkVideo(entry: WorkMedia): Promise<WorkMedia> {
  const youtubeId = youtubeVideoId(entry.youtubeUrl);
  if (youtubeId) {
    return { ...entry, youtubeId };
  }

  const url = entry.url?.trim();
  if (!url) {
    return entry;
  }

  const { resolveVimeoVideo } = await import('./vimeo');
  const resolved = await resolveVimeoVideo(url).catch(() => undefined);
  return resolved ? { ...entry, videoSrc: resolved.src, videoPoster: resolved.poster } : entry;
}

async function enrichWorks(works: WorkDocument[]): Promise<WorkDocument[]> {
  const { normalizePlainText } = await import('./portableText');

  return Promise.all(
    works.map(async (work) => {
      const description = normalizePlainText(work.description) || undefined;

      if (!work.media?.length) {
        return { ...work, description };
      }

      const media = await Promise.all(work.media.map((entry) => withResolvedWorkVideo(entry)));

      return { ...work, description, media };
    })
  );
}

export async function getWorks(): Promise<WorkDocument[]> {
  if (!client) {
    return [];
  }
  const works = await sanityFetch<WorkDocument[]>(
    `*[_type == "work"] | order(sortOrder asc, year desc) ${workDocumentProjection}`,
    {},
    []
  );

  return enrichWorks(works);
}

export async function getWorkPage(): Promise<WorkPageDocument | null> {
  if (!client) {
    return null;
  }

  const page = await sanityFetch<WorkPageDocument | null>(
    `*[_type == "workPage" && _id == $id][0]{
      backgroundImage { ..., alt, asset->{ url, mimeType } },
      clients[]{ name },
      "works": workItems[]->${workDocumentProjection}
    }`,
    { id: WORK_PAGE_DOCUMENT_ID },
    null
  );

  if (!page) {
    return null;
  }

  const works = (page.works ?? []).filter((work): work is WorkDocument => Boolean(work?._id));
  return {
    ...page,
    works: await enrichWorks(works)
  };
}

const exhibitionMediaProjection = `{
  kind,
  videoUrl,
  youtubeUrl,
  image { ..., alt, asset->{ url, mimeType } }
}`;

const exhibitionListProjection = `{
  _id,
  title,
  slug,
  thumbnailImage { ..., alt, asset->{ url, mimeType } },
  fullImage { ..., alt, asset->{ url, mimeType } },
  tags,
  location,
  year,
  displayYear,
  "artists": artists[]->{ _id, name, country }
}`;

const exhibitionContentProjection = `content[]{
  _type,
  _key,
  _type == "exhibitionFullImageBlock" => {
    media ${exhibitionMediaProjection}
  },
  _type == "exhibitionTwoColumnBlock" => {
    left {
      contentType,
      media ${exhibitionMediaProjection},
      text { title, content, footnote }
    },
    right {
      contentType,
      media ${exhibitionMediaProjection},
      text { title, content, footnote }
    }
  },
  _type == "exhibitionLinkBlock" => {
    title,
    description,
    url,
    display,
    buttonLabel,
    openIn,
    previewImage { ..., alt, asset->{ url, mimeType } }
  }
}`;

async function enrichExhibitionMedia(media: ExhibitionMedia | undefined): Promise<ExhibitionMedia | undefined> {
  if (!media?.kind || media.kind !== 'video') {
    return media;
  }

  const youtubeId = youtubeVideoId(media.youtubeUrl);
  if (youtubeId) {
    return { ...media, youtubeId };
  }

  if (!media.videoUrl?.trim()) {
    return media;
  }

  const { resolveVimeoVideoSrc } = await import('./vimeo');
  const videoSrc = await resolveVimeoVideoSrc(media.videoUrl).catch(() => undefined);
  return videoSrc ? { ...media, videoSrc } : media;
}

async function enrichExhibitionColumn(
  column: ExhibitionColumn | undefined
): Promise<ExhibitionColumn | undefined> {
  if (!column || column.contentType !== 'media' || !column.media) {
    return column;
  }

  return {
    ...column,
    media: await enrichExhibitionMedia(column.media)
  };
}

async function enrichExhibitionContent(
  content: ExhibitionContentBlock[] | undefined
): Promise<ExhibitionContentBlock[] | undefined> {
  if (!content?.length) {
    return content;
  }

  return Promise.all(
    content.map(async (block) => {
      if (block._type === 'exhibitionFullImageBlock') {
        return {
          ...block,
          media: await enrichExhibitionMedia(block.media)
        };
      }

      if (block._type !== 'exhibitionTwoColumnBlock') {
        return block;
      }

      const [left, right] = await Promise.all([
        enrichExhibitionColumn(block.left),
        enrichExhibitionColumn(block.right)
      ]);

      return { ...block, left, right };
    })
  );
}

async function enrichExhibition(exhibition: ExhibitionDocument): Promise<ExhibitionDocument> {
  return {
    ...exhibition,
    content: await enrichExhibitionContent(exhibition.content)
  };
}

export async function getExhibitionsPage(): Promise<ExhibitionsPageDocument | null> {
  if (!client) {
    return null;
  }

  const page = await sanityFetch<ExhibitionsPageDocument | null>(
    `*[_type == "exhibitionsPage" && _id == $id][0]{
      thumbnailBackgroundImage { ..., alt, asset->{ url, mimeType } },
      fullBackgroundImage { ..., alt, asset->{ url, mimeType } },
      singleBackgroundImage { ..., alt, asset->{ url, mimeType } },
      "exhibitions": exhibitions[]->${exhibitionListProjection}
    }`,
    { id: EXHIBITIONS_PAGE_DOCUMENT_ID },
    null
  );

  if (!page) {
    return null;
  }

  let exhibitions = (page.exhibitions ?? []).filter((item): item is ExhibitionDocument =>
    Boolean(item?._id)
  );

  if (exhibitions.length === 0) {
    exhibitions = await sanityFetch<ExhibitionDocument[]>(
      `*[_type == "exhibition"] | order(title asc) ${exhibitionListProjection}`,
      {},
      []
    );
  }

  return {
    thumbnailBackgroundImage: page.thumbnailBackgroundImage,
    fullBackgroundImage: page.fullBackgroundImage,
    singleBackgroundImage: page.singleBackgroundImage,
    exhibitions
  };
}

export async function getExhibitionsSingleBackgroundImage(): Promise<SanityImageWithAlt | null> {
  if (!client) {
    return null;
  }

  return sanityFetch<SanityImageWithAlt | null>(
    `*[_type == "exhibitionsPage" && _id == $id][0].singleBackgroundImage {
      ...,
      alt,
      asset->{ url, mimeType }
    }`,
    { id: EXHIBITIONS_PAGE_DOCUMENT_ID },
    null
  );
}

export async function getExhibitionBySlug(slug: string): Promise<ExhibitionDocument | null> {
  if (!client) {
    return null;
  }

  const exhibition = await sanityFetch<ExhibitionDocument | null>(
    `*[_type == "exhibition" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      thumbnailImage { ..., alt, asset->{ url, mimeType } },
      tags,
      location,
      year,
      displayYear,
      "artists": artists[]->{ _id, name, country },
      ${exhibitionContentProjection}
    }`,
    { slug },
    null,
    { rethrow: true }
  );

  if (!exhibition) {
    return null;
  }

  return enrichExhibition(exhibition);
}

const portfolioItemListProjection = `{
  _id,
  title,
  slug,
  subtitle,
  year,
  displayYear,
  thumbnailImage { ..., alt, asset->{ url, mimeType } },
  sortOrder
}`;

const portfolioItemProjection = `{
  _id,
  title,
  slug,
  subtitle,
  year,
  displayYear,
  thumbnailImage { ..., alt, asset->{ url, mimeType } },
  media[]{
    url,
    youtubeUrl,
    footnote,
    poster { ..., alt, asset->{ url, mimeType } },
    image { ..., alt, asset->{ url, mimeType } }
  },
  sortOrder
}`;

async function enrichPortfolioItems(
  items: PortfolioItemDocument[]
): Promise<PortfolioItemDocument[]> {
  return Promise.all(
    items.map(async (item) => {
      if (!item.media?.length) {
        return item;
      }

      const media = await Promise.all(item.media.map((entry) => withResolvedWorkVideo(entry)));
      return { ...item, media };
    })
  );
}

export async function getPortfolioPage(): Promise<PortfolioPageDocument | null> {
  if (!client) {
    return null;
  }

  const page = await sanityFetch<PortfolioPageDocument | null>(
    `*[_type == "portfolioPage" && _id == $id][0]{
      backgroundImage { ..., alt, asset->{ url, mimeType } },
      "portfolioItems": portfolioItems[]->${portfolioItemListProjection}
    }`,
    { id: PORTFOLIO_PAGE_DOCUMENT_ID },
    null
  );

  if (!page) {
    return null;
  }

  let portfolioItems = (page.portfolioItems ?? []).filter((item): item is PortfolioItemDocument =>
    Boolean(item?._id)
  );

  if (portfolioItems.length === 0) {
    portfolioItems = await sanityFetch<PortfolioItemDocument[]>(
      `*[_type == "portfolioItem"] | order(sortOrder asc) ${portfolioItemListProjection}`,
      {},
      []
    );
  }

  return {
    backgroundImage: page.backgroundImage,
    portfolioItems
  };
}

export async function getPortfolioItemBySlug(slug: string): Promise<PortfolioItemDocument | null> {
  if (!client) {
    return null;
  }

  const item = await sanityFetch<PortfolioItemDocument | null>(
    `*[_type == "portfolioItem" && slug.current == $slug][0] ${portfolioItemProjection}`,
    { slug },
    null,
    { rethrow: true }
  );

  if (!item) {
    return null;
  }

  const [enriched] = await enrichPortfolioItems([item]);
  return enriched ?? null;
}

export async function getPortfolioItems(): Promise<PortfolioItemDocument[]> {
  const page = await getPortfolioPage();
  return page?.portfolioItems ?? [];
}

export async function getPodcasts(): Promise<PodcastDocument[]> {
  const page = await getPodcastsPage();
  return page?.podcasts ?? [];
}

const podcastDocumentProjection = `{
  _id,
  title,
  podcaster,
  number,
  slug,
  publishDate,
  sortOrder,
  "audioFileUrl": audioFile.asset->url,
  playerBackgroundImage { ..., alt, asset->{ url, mimeType } }
}`;

export function formatPodcastNumber(number: number | null | undefined): string {
  if (number == null || !Number.isFinite(number)) {
    return '000';
  }

  return String(Math.max(0, Math.floor(number))).padStart(3, '0');
}

export function formatPodcastDate(isoDate: string | null | undefined): string {
  if (!isoDate) {
    return '';
  }

  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) {
    return isoDate;
  }

  return `${day}.${month}.${year}`;
}

/** Prefer Display year when set; otherwise fall back to the numeric Year. */
export function resolveDisplayYear(doc: {
  year?: number | null;
  displayYear?: string | null;
}): string | undefined {
  const label = doc.displayYear?.trim();
  if (label) {
    return label;
  }
  if (doc.year != null) {
    return String(doc.year);
  }
  return undefined;
}

export function formatElapsedTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '00:00:00';
  }

  const seconds = Math.floor(totalSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}

export async function getPodcastsPage(): Promise<PodcastPageDocument | null> {
  if (!client) {
    return null;
  }

  const page = await sanityFetch<PodcastPageDocument | null>(
    `*[_type == "podcastPage" && _id == $id][0]{
      backgroundImage { ..., alt, asset->{ url, mimeType } },
      "podcasts": podcasts[]->${podcastDocumentProjection}
    }`,
    { id: PODCAST_PAGE_DOCUMENT_ID },
    null
  );

  if (!page) {
    return null;
  }

  let podcasts = (page.podcasts ?? []).filter((podcast): podcast is PodcastDocument =>
    Boolean(podcast?._id)
  );

  if (podcasts.length === 0) {
    podcasts = await sanityFetch<PodcastDocument[]>(
      `*[_type == "podcast"] | order(sortOrder asc, number desc) ${podcastDocumentProjection}`,
      {},
      []
    );
  }

  return {
    backgroundImage: page.backgroundImage,
    podcasts
  };
}

export async function getPodcastBySlug(slug: string): Promise<PodcastDocument | null> {
  if (!client) {
    return null;
  }

  return sanityFetch<PodcastDocument | null>(
    `*[_type == "podcast" && slug.current == $slug][0] ${podcastDocumentProjection}`,
    { slug },
    null,
    { rethrow: true }
  );
}

export async function getAbout(): Promise<AboutDocument | null> {
  if (!client) {
    return null;
  }
  return sanityFetch<AboutDocument | null>(
    `*[_type == "about" && _id == $id][0]{
      description,
      teamMembers[]{
        name,
        position,
        country,
        description,
        image { ..., alt, asset->{ url, mimeType } }
      },
      contact,
      connect
    }`,
    { id: ABOUT_DOCUMENT_ID },
    null
  );
}

export type ExhibitionLinkBlock = Extract<ExhibitionContentBlock, { _type: 'exhibitionLinkBlock' }>;

/** URL of the full-screen wrapper page for an exhibition's link block. */
export function exhibitionExperienceHref(slug: string, blockKey?: string): string {
  const base = `/exhibitions/${encodeURIComponent(slug)}/experience`;
  return blockKey ? `${base}?block=${encodeURIComponent(blockKey)}` : base;
}

/** The link block a wrapper page shows: the one with `blockKey`, else the first one. */
export function findExhibitionLinkBlock(
  exhibition: ExhibitionDocument,
  blockKey?: string | null
): ExhibitionLinkBlock | undefined {
  const links = (exhibition.content ?? []).filter(
    (block): block is ExhibitionLinkBlock => block._type === 'exhibitionLinkBlock' && Boolean(block.url?.trim())
  );
  return blockKey ? links.find((block) => block._key === blockKey) : links[0];
}

/** Link block destination; site folder paths (/experiences/x/) get index.html so they also load in local dev. */
export function exhibitionLinkUrl(url: string | undefined): string | undefined {
  const trimmed = url?.trim();
  if (!trimmed) return undefined;
  return trimmed.startsWith('/') && !trimmed.startsWith('//') && trimmed.endsWith('/')
    ? `${trimmed}index.html`
    : trimmed;
}

/** 1200×630 JPEG for link previews (Open Graph); crops around the hotspot. */
export function shareImageUrl(source: SanityImageSource | null | undefined): string | undefined {
  if (!imageBuilder || source == null) return undefined;
  try {
    return imageBuilder.image(source).width(1200).height(630).fit('crop').format('jpg').quality(80).url();
  } catch {
    return undefined;
  }
}
