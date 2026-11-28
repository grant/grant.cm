import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

describe('public crawl guidance', () => {
  it('ships an explicit robots.txt for classic and AI crawlers', () => {
    const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
    for (const agent of [
      'OAI-SearchBot',
      'ChatGPT-User',
      'GPTBot',
      'Claude-SearchBot',
      'ClaudeBot',
      'PerplexityBot',
      'Google-Extended',
      '*',
    ]) {
      expect(robots).toContain(`User-agent: ${agent}`);
    }
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://grant.cm/sitemap.xml');
  });

  it('lists every indexable public page in sitemap.xml without redirects or error routes', () => {
    const sitemap = fs.readFileSync(
      path.join(PUBLIC_DIR, 'sitemap.xml'),
      'utf8',
    );
    const locs = Array.from(
      sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
      match => match[1],
    );
    expect(locs).toEqual([
      'https://grant.cm/',
      'https://grant.cm/consulting',
      'https://grant.cm/videos',
      'https://grant.cm/resume',
      'https://grant.cm/cal',
      'https://grant.cm/dinner',
      'https://grant.cm/privacy',
    ]);
  });
});
