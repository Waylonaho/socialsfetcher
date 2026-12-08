import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { INDEXED_PRIMARY_ROUTES } from './[platform]/[action]/[modifier]/page';

function getValidSlugsWithDates(srcPath: string): { slug: string; lastModified: Date }[] {
  if (!fs.existsSync(srcPath)) return [];

  return fs
    .readdirSync(srcPath, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => {
      const pageFile = path.join(srcPath, dirent.name, 'page.tsx');
      if (!fs.existsSync(pageFile)) return null;
      const stats = fs.statSync(pageFile);
      return {
        slug: dirent.name,
        lastModified: stats.mtime,
      };
    })
    .filter((item): item is { slug: string; lastModified: Date } => item !== null);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.socialsfetcher.com';
  const defaultDate = new Date('2026-12-08');
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const addEntry = (
    routePath: string,
    priority: number,
    changeFrequency: 'daily' | 'weekly' | 'monthly',
    lastModified: Date = defaultDate
  ) => {
    const fullUrl = `${baseUrl}${routePath}`;
    if (!seen.has(fullUrl)) {
      seen.add(fullUrl);
      entries.push({ url: fullUrl, lastModified, changeFrequency, priority });
    }
  };

  // 1. Core Top-Level Pages
  addEntry('', 1.0, 'daily', new Date());
  addEntry('/specs', 0.95, 'weekly', new Date());
  addEntry('/blog', 0.9, 'daily', new Date());
  addEntry('/download/hd-4k', 0.85, 'weekly', defaultDate);
  addEntry('/about', 0.75, 'monthly', defaultDate);
  addEntry('/privacy', 0.3, 'monthly', defaultDate);

  // 2. Auto-discover ALL Interactive Tools in app/tools/* (High Priority: 0.95)
  const toolsDir = path.join(process.cwd(), 'app', 'tools');
  getValidSlugsWithDates(toolsDir).forEach(({ slug, lastModified }) => {
    addEntry(`/tools/${slug}`, 0.95, 'weekly', lastModified);
  });

  // 3. Auto-discover ALL Blog Guides in app/blog/* (Priority: 0.85)
  const blogDir = path.join(process.cwd(), 'app', 'blog');
  getValidSlugsWithDates(blogDir).forEach(({ slug, lastModified }) => {
    addEntry(`/blog/${slug}`, 0.85, 'weekly', lastModified);
  });

  // 4. Only the 12 Primary High-Intent Platform Routes (Prevents Crawl Dilution)
  INDEXED_PRIMARY_ROUTES.forEach(({ platform, action, modifier }) => {
    addEntry(`/${platform}/${action}/${modifier}`, 0.85, 'weekly', defaultDate);
  });

  return entries;
}
