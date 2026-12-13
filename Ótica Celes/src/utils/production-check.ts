import { products } from '@/data/products';
import { stores } from '@/data/stores';
import { company, aboutCopy } from '@/data/company';
import { whatsappChannels } from '@/data/contacts';
import { departments } from '@/data/departments';
import { serviceGroups } from '@/data/services';
import { faq } from '@/data/faq';
import { instagramPosts } from '@/data/social';
import { contentReport, formatReport } from './content-guard';

const brandFiles = import.meta.glob('/src/assets/brand/logo.{svg,png,webp,jpg}');

let ran = false;

/** Roda a trava de publicação (uma vez por build). Lança erro se houver pendências. */
export function assertProductionReady(siteUrl: string): void {
  if (ran) return;
  ran = true;
  const report = contentReport({
    siteUrl,
    hasLogo: Object.keys(brandFiles).length > 0,
    products,
    stores,
    channels: Object.values(whatsappChannels),
    departments,
    serviceGroups,
    faq,
    company,
    instagramPostCount: instagramPosts.length,
    illustrativeAboutPhotos: aboutCopy.photos.filter((photo) => photo.illustrative).length,
  });
  const text = formatReport(report);
  if (report.errors.length) throw new Error(text);
  if (report.warnings.length) console.warn(text);
}
