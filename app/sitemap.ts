import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { generateStaticParams } from './[platform]/[action]/[modifier]/page';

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
  const defaultDate = new Date('2026-12-04');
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

  // 1. Core Top-Level & Flagship Platform Routes (Highest Crawl Priority)
  addEntry('', 1.0, 'daily', new Date());
  addEntry('/specs', 0.95, 'weekly', new Date());
  addEntry('/blog', 0.9, 'daily', new Date());
  addEntry('/tiktok/download/no-watermark', 0.95, 'weekly', defaultDate);
  addEntry('/instagram/reels/downloader', 0.95, 'weekly', defaultDate);
  addEntry('/youtube/shorts/saver', 0.95, 'weekly', defaultDate);
  addEntry('/twitter/video/mp4', 0.95, 'weekly', defaultDate);
  addEntry('/download/hd-4k', 0.85, 'weekly', defaultDate);
  addEntry('/about', 0.7, 'monthly', defaultDate);
  addEntry('/privacy', 0.3, 'monthly', defaultDate);

  // 2. Auto-discover ALL Tools in app/tools/* (High Priority: 0.95)
  const toolsDir = path.join(process.cwd(), 'app', 'tools');
  getValidSlugsWithDates(toolsDir).forEach(({ slug, lastModified }) => {
    addEntry(`/tools/${slug}`, 0.95, 'weekly', lastModified);
  });

  // 3. Auto-discover ALL Blog Posts in app/blog/* (Priority: 0.85)
  const blogDir = path.join(process.cwd(), 'app', 'blog');
  getValidSlugsWithDates(blogDir).forEach(({ slug, lastModified }) => {
    addEntry(`/blog/${slug}`, 0.85, 'weekly', lastModified);
  });

  // 4. Programmatic Platform Permutations (Lower Priority: 0.6 so tools & guides get crawled first)
  const dynamicRoutes = await generateStaticParams();
  dynamicRoutes.forEach(({ platform, action, modifier }) => {
    addEntry(`/${platform}/${action}/${modifier}`, 0.6, 'monthly', defaultDate);
  });

  return entries;
}
