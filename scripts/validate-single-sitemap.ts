import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const EXPECTED_ORIGIN = 'https://2027vpntop.click';
const FORBIDDEN_DOMAINS = ['pages.dev', 'localhost', 'http://127.0.0.1', 'https://127.0.0.1', '2027tizibang', '2027tizitop', 'www.2027vpntop.click'];

interface ValidationResult {
  errors: string[];
  warnings: string[];
  stats: {
    sitemapCount: number;
    sitemapUrlCount: number;
    sitemapBytes: number;
    htmlPageCount: number;
    indexedPageCount: number;
    articleCount: number;
    duplicateUrlCount: number;
    invalidUrlCount: number;
    subSitemapCount: number;
    sitemapIndexCount: number;
    robotsSitemapCount: number;
  };
}

function walkFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function urlPathToDistFile(urlPath: string): string {
  if (urlPath === '/' || urlPath === '') {
    return path.join(DIST_DIR, 'index.html');
  }
  const clean = urlPath.replace(/^\/+/, '').replace(/\/+$/, '');
  const asIndex = path.join(DIST_DIR, clean, 'index.html');
  if (fs.existsSync(asIndex)) return asIndex;
  return path.join(DIST_DIR, clean);
}

function distFileToUrlPath(filePath: string): string {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function main(): void {
  const result: ValidationResult = {
    errors: [],
    warnings: [],
    stats: {
      sitemapCount: 0,
      sitemapUrlCount: 0,
      sitemapBytes: 0,
      htmlPageCount: 0,
      indexedPageCount: 0,
      articleCount: 0,
      duplicateUrlCount: 0,
      invalidUrlCount: 0,
      subSitemapCount: 0,
      sitemapIndexCount: 0,
      robotsSitemapCount: 0,
    },
  };

  if (!fs.existsSync(DIST_DIR)) {
    console.error('ERROR: dist/ directory does not exist. Run build first.');
    process.exit(1);
  }

  const distFiles = walkFiles(DIST_DIR);

  // 1-4. Check sitemap files in dist/
  const sitemapFiles = distFiles.filter((f) => /sitemap.*\.xml$/i.test(path.basename(f)));
  result.stats.sitemapCount = sitemapFiles.length;

  const mainSitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  if (!fs.existsSync(mainSitemapPath)) {
    result.errors.push('Missing dist/sitemap.xml');
  }

  for (const file of sitemapFiles) {
    const base = path.basename(file).toLowerCase();
    if (base === 'sitemap-index.xml' || base === 'sitemap_index.xml') {
      result.stats.sitemapIndexCount++;
      result.errors.push(`Forbidden sitemap index file found: ${path.relative(ROOT, file)}`);
    } else if (base !== 'sitemap.xml') {
      result.stats.subSitemapCount++;
      result.errors.push(`Forbidden sub-sitemap file found: ${path.relative(ROOT, file)}`);
    }
  }

  if (sitemapFiles.length !== 1) {
    result.errors.push(`Expected exactly 1 sitemap file in dist/, found ${sitemapFiles.length}`);
  }

  // 5-14. Parse and validate dist/sitemap.xml
  const sitemapUrls: string[] = [];
  const sitemapUrlSet = new Set<string>();

  if (fs.existsSync(mainSitemapPath)) {
    const xml = fs.readFileSync(mainSitemapPath, 'utf8');
    result.stats.sitemapBytes = Buffer.byteLength(xml, 'utf8');

    if (result.stats.sitemapBytes > 50 * 1024 * 1024) {
      result.errors.push(`sitemap.xml exceeds 50MB limit (${result.stats.sitemapBytes} bytes)`);
    }

    if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
      result.errors.push('sitemap.xml missing standard XML declaration');
    }
    if (!xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') || !xml.trim().endsWith('</urlset>')) {
      result.errors.push('sitemap.xml missing valid <urlset> root element');
    }
    if (/<sitemapindex[\s>]/i.test(xml)) {
      result.stats.sitemapIndexCount++;
      result.errors.push('sitemap.xml contains <sitemapindex> tag');
    }

    const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
    const locTags = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
    if (urlBlocks.length !== locTags.length) {
      result.errors.push(`XML mismatch: ${urlBlocks.length} <url> blocks vs ${locTags.length} <loc> tags`);
    }

    for (const m of locTags) {
      const loc = m[1].trim();
      sitemapUrls.push(loc);

      if (sitemapUrlSet.has(loc)) {
        result.stats.duplicateUrlCount++;
        result.errors.push(`Duplicate URL in sitemap.xml: ${loc}`);
      }
      sitemapUrlSet.add(loc);

      if (!loc.startsWith(EXPECTED_ORIGIN + '/')) {
        result.stats.invalidUrlCount++;
        result.errors.push(`URL does not use official HTTPS origin ${EXPECTED_ORIGIN}: ${loc}`);
      }

      for (const bad of FORBIDDEN_DOMAINS) {
        if (loc.toLowerCase().includes(bad)) {
          result.stats.invalidUrlCount++;
          result.errors.push(`URL contains forbidden domain "${bad}": ${loc}`);
        }
      }

      if (loc.includes('?')) {
        result.stats.invalidUrlCount++;
        result.errors.push(`URL contains query parameters: ${loc}`);
      }

      const urlPath = loc.slice(EXPECTED_ORIGIN.length);
      if (urlPath === '/404/' || urlPath === '/404.html' || urlPath.startsWith('/go/') || urlPath === '/go.html' || urlPath === '/search/') {
        result.stats.invalidUrlCount++;
        result.errors.push(`Forbidden route in sitemap.xml: ${loc}`);
      }

      const targetFile = urlPathToDistFile(urlPath);
      if (!fs.existsSync(targetFile)) {
        result.stats.invalidUrlCount++;
        result.errors.push(`Sitemap URL has no matching built file (${targetFile}): ${loc}`);
      }
    }

    result.stats.sitemapUrlCount = sitemapUrls.length;
    if (sitemapUrls.length > 50000) {
      result.errors.push(`sitemap.xml exceeds 50,000 URL limit (${sitemapUrls.length})`);
    }
  }

  // 13. Validate robots.txt
  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    result.errors.push('Missing dist/robots.txt');
  } else {
    const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
    const sitemapLines = robotsTxt
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^sitemap:/i.test(l));
    result.stats.robotsSitemapCount = sitemapLines.length;
    if (sitemapLines.length !== 1 || sitemapLines[0] !== `Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`) {
      result.errors.push(`robots.txt must reference only ${EXPECTED_ORIGIN}/sitemap.xml; found: ${JSON.stringify(sitemapLines)}`);
    }
    if (!/User-agent:\s*\*/i.test(robotsTxt) || !/Allow:\s*\//i.test(robotsTxt)) {
      result.errors.push('robots.txt missing "User-agent: *" or "Allow: /"');
    }
  }

  // 15. Verify all published articles are in sitemap.xml
  if (fs.existsSync(ARTICLES_DIR)) {
    const articleFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => /\.(md|mdx)$/i.test(f));
    result.stats.articleCount = articleFiles.length;
    for (const file of articleFiles) {
      const slug = file.replace(/\.(md|mdx)$/i, '');
      const expectedUrl = `${EXPECTED_ORIGIN}/articles/${slug}/`;
      if (!sitemapUrlSet.has(expectedUrl)) {
        result.errors.push(`Published article missing from sitemap.xml: ${expectedUrl}`);
      }
    }
  }

  // Full-site HTML & SEO checks
  const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));
  result.stats.htmlPageCount = htmlFiles.length;

  for (const htmlFile of htmlFiles) {
    const rel = path.relative(DIST_DIR, htmlFile).replace(/\\/g, '/');
    if (rel === 'go.html' || rel.startsWith('pagefind/')) continue;

    const html = fs.readFileSync(htmlFile, 'utf8');
    const isNoindex = /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(html);
    const urlPath = distFileToUrlPath(htmlFile);
    const fullUrl = `${EXPECTED_ORIGIN}${urlPath}`;

    if (isNoindex) {
      if (sitemapUrlSet.has(fullUrl)) {
        result.errors.push(`Noindex page included in sitemap.xml: ${fullUrl}`);
      }
      continue;
    }

    if (rel === '404.html') continue;

    result.stats.indexedPageCount++;

    // Ensure every indexable page is in sitemap.xml
    if (!sitemapUrlSet.has(fullUrl)) {
      result.errors.push(`Indexable HTML page missing from sitemap.xml: ${fullUrl}`);
    }

    // Check Title
    const titleMatch = html.match(/<title>(.*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      result.errors.push(`Missing <title> on ${urlPath}`);
    }

    // Check Meta Description
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      result.errors.push(`Missing meta description on ${urlPath}`);
    }

    // Check Canonical (self-referencing)
    const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    if (!canonMatch) {
      result.errors.push(`Missing canonical link on ${urlPath}`);
    } else if (canonMatch[1] !== fullUrl) {
      result.errors.push(`Canonical mismatch on ${urlPath}: expected ${fullUrl}, got ${canonMatch[1]}`);
    }

    // Check Open Graph
    if (!/<meta\s+property=["']og:title["']/i.test(html) || !/<meta\s+property=["']og:url["']/i.test(html)) {
      result.errors.push(`Missing Open Graph tags on ${urlPath}`);
    }

    // Check JSON-LD
    if (!/<script\s+type=["']application\/ld\+json["']>/i.test(html)) {
      result.errors.push(`Missing JSON-LD structured data on ${urlPath}`);
    }

    // Check H1
    if (!/<h1[\s>]/i.test(html)) {
      result.errors.push(`Missing <h1> on ${urlPath}`);
    }

    // Check forbidden domains in HTML
    for (const bad of FORBIDDEN_DOMAINS) {
      if (html.toLowerCase().includes(bad)) {
        result.errors.push(`Forbidden domain "${bad}" found in ${urlPath}`);
      }
    }

    // Check img alt
    for (const imgMatch of html.matchAll(/<img\b([^>]*)>/gi)) {
      if (!/\balt=["'][^"']*["']/i.test(imgMatch[1])) {
        result.warnings.push(`<img> missing alt attribute on ${urlPath}`);
      }
    }
  }

  console.log('=== Sitemap & SEO Validation Summary ===');
  console.log(JSON.stringify(result.stats, null, 2));

  if (result.warnings.length > 0) {
    console.log(`\nWarnings (${result.warnings.length}):`);
    for (const w of result.warnings) console.log(`  - ${w}`);
  }

  if (result.errors.length > 0) {
    console.error(`\nErrors (${result.errors.length}):`);
    for (const e of result.errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  console.log('\nALL SITEMAP AND SEO CHECKS PASSED.');
}

main();
