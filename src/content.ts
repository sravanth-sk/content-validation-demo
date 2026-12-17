import type { Page } from '@playwright/test';

export interface PageContent {
  title: string;
  description: string;
  headings: string[];
  links: string[];
  imageDescriptions: string[];
}

export async function extractContent(page: Page): Promise<PageContent> {
  return page.evaluate(() => ({
    title: document.title.trim(),
    description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content.trim() ?? '',
    headings: Array.from(document.querySelectorAll('main h1, main h2'), element => element.textContent?.trim() ?? ''),
    links: Array.from(document.querySelectorAll<HTMLAnchorElement>('main a'), element => `${element.textContent?.trim() ?? ''} | ${element.getAttribute('href') ?? ''}`),
    imageDescriptions: Array.from(document.querySelectorAll<HTMLImageElement>('main img'), element => element.alt.trim()),
  }));
}

export function findDifferences(reference: PageContent, candidate: PageContent): string[] {
  const fields: (keyof PageContent)[] = ['title', 'description', 'headings', 'links', 'imageDescriptions'];
  return fields.filter(field => JSON.stringify(reference[field]) !== JSON.stringify(candidate[field]));
}
