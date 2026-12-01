import type { SchemaTypeDefinition } from 'sanity';
import { aboutType } from './documents/about';
import { artistType } from './documents/artist';
import { brandType } from './documents/brand';
import { exhibitionType } from './documents/exhibition';
import { exhibitionsPageType } from './documents/exhibitionsPage';
import { homeType } from './documents/home';
import { legalPageType } from './documents/legalPage';
import { podcastType } from './documents/podcast';
import { podcastPageType } from './documents/podcastPage';
import { portfolioItemType } from './documents/portfolioItem';
import { portfolioPageType } from './documents/portfolioPage';
import { productType } from './documents/product';
import { productVariantType } from './documents/productVariant';
import { shopType } from './documents/shop';
import { siteFooterType } from './documents/siteFooter';
import { siteHeaderType } from './documents/siteHeader';
import { tagType } from './documents/tag';
import { workType } from './documents/work';
import { workPageType } from './documents/workPage';
import { footerLinkType } from './objects/footerLink';
import { siteMenuLinkType } from './objects/siteMenuLink';
import { clientType } from './objects/client';
import { connectLinkType } from './objects/connectLink';
import { connectSectionType } from './objects/connectSection';
import { contactSectionType } from './objects/contactSection';
import { teamMemberType } from './objects/teamMember';
import { vimeoVideoType } from './objects/vimeoVideo';
import { exhibitionColumnType } from './objects/exhibitionColumn';
import { exhibitionFullImageBlockType } from './objects/exhibitionFullImageBlock';
import { exhibitionLinkBlockType } from './objects/exhibitionLinkBlock';
import { exhibitionMediaType } from './objects/exhibitionMedia';
import { exhibitionTextType } from './objects/exhibitionText';
import { exhibitionTwoColumnBlockType } from './objects/exhibitionTwoColumnBlock';
import { workMediaType } from './objects/workMedia';
import { inventoryType } from './shopify/inventory';
import { optionType } from './shopify/option';
import { priceRangeType } from './shopify/priceRange';
import { shopifyProductType } from './shopify/shopifyProduct';
import { shopifyProductVariantType } from './shopify/shopifyProductVariant';
import { shopifyShopType } from './shopify/shopifyShop';

export const schemaTypes: SchemaTypeDefinition[] = [
  vimeoVideoType,
  exhibitionMediaType,
  exhibitionTextType,
  exhibitionColumnType,
  exhibitionFullImageBlockType,
  exhibitionTwoColumnBlockType,
  exhibitionLinkBlockType,
  workMediaType,
  footerLinkType,
  siteMenuLinkType,
  teamMemberType,
  contactSectionType,
  clientType,
  connectLinkType,
  connectSectionType,
  homeType,
  siteHeaderType,
  siteFooterType,
  legalPageType,
  aboutType,
  shopType,
  workType,
  workPageType,
  exhibitionsPageType,
  exhibitionType,
  artistType,
  portfolioPageType,
  portfolioItemType,
  podcastPageType,
  podcastType,
  brandType,
  tagType,
  optionType,
  priceRangeType,
  inventoryType,
  shopifyShopType,
  shopifyProductVariantType,
  shopifyProductType,
  productVariantType,
  productType
];
