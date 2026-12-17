# Playwright content comparison demo

A standalone, sanitized example inspired by web content validation work. It compares five pairs of fictional local pages representing production and preview environments. It contains no company code, real URLs, credentials, or customer data.

## What it demonstrates

- Opens each pair of pages in separate browser contexts.
- Compares page titles, meta descriptions, headings, link text and targets, and image descriptions.
- Attaches both screenshots and a JSON comparison to a Playwright HTML report.
- Includes one deliberately different heading to demonstrate mismatch detection. The test passes when that expected difference is detected; the other four pairs should match.

## Run locally

Install Node.js 20 or newer, then from this folder run:

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run report
```

The test runner starts and stops the local fixture server automatically. The report opens locally; it is not deployed to the internet.

## Sharing

Create a **new public repository** for this demo. Upload only `README.md`, `.gitignore`, `package.json`, `package-lock.json`, `tsconfig.json`, `playwright.config.ts`, and the `src`, `scripts`, and `tests` folders. Do not upload `node_modules`, `dist`, `playwright-report`, `test-results`, the parent project, or its Git history. Review the files before publishing. To use real pages, replace the sample fixtures and test inputs only when you have permission; never commit credentials or sensitive URLs.
