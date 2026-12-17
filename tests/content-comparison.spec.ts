import { test, expect } from '@playwright/test';
import { extractContent, findDifferences } from '../src/content';

const examples = [
  { slug: 'getting-started', expectedDifferences: [] },
  { slug: 'team-workspace', expectedDifferences: [] },
  { slug: 'project-planning', expectedDifferences: [] },
  { slug: 'help-center', expectedDifferences: [] },
  { slug: 'release-notes', expectedDifferences: ['headings'] },
];

for (const example of examples) {
  test(`compare ${example.slug}`, async ({ browser, baseURL }, testInfo) => {
    const referenceContext = await browser.newContext();
    const candidateContext = await browser.newContext();
    try {
      const [referencePage, candidatePage] = await Promise.all([
        referenceContext.newPage(),
        candidateContext.newPage(),
      ]);
      const [referenceResponse, candidateResponse] = await Promise.all([
        referencePage.goto(`${baseURL}/production/${example.slug}`),
        candidatePage.goto(`${baseURL}/preview/${example.slug}`),
      ]);
      expect(referenceResponse?.ok(), 'Production sample must load').toBe(true);
      expect(candidateResponse?.ok(), 'Preview sample must load').toBe(true);

      const [reference, candidate, referenceScreenshot, candidateScreenshot] = await Promise.all([
        extractContent(referencePage),
        extractContent(candidatePage),
        referencePage.screenshot({ fullPage: true }),
        candidatePage.screenshot({ fullPage: true }),
      ]);
      const differences = findDifferences(reference, candidate);
      await Promise.all([
        testInfo.attach('production.png', { body: referenceScreenshot, contentType: 'image/png' }),
        testInfo.attach('preview.png', { body: candidateScreenshot, contentType: 'image/png' }),
        testInfo.attach('comparison.json', {
          body: Buffer.from(JSON.stringify({ reference, candidate, differences }, null, 2)),
          contentType: 'application/json',
        }),
      ]);
      expect(differences).toEqual(example.expectedDifferences);
    } finally {
      await Promise.all([referenceContext.close(), candidateContext.close()]);
    }
  });
}
