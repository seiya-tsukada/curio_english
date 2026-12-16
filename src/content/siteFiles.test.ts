import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import type { TopicFile } from './schema';
import {
  SITE_URL,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  buildTopicMarkdown,
  publishedTopics,
  todayInJapan,
} from './siteFiles';

const TOPICS_DIR = path.resolve(import.meta.dirname, '../../content/topics');
const [sample] = fs
  .readdirSync(TOPICS_DIR)
  .filter((name) => name.endsWith('.json'))
  .map((name) => JSON.parse(fs.readFileSync(path.join(TOPICS_DIR, name), 'utf8')) as TopicFile);

const withDate = (id: string, publishedAt: string): TopicFile => ({ ...sample, id, publishedAt });

describe('todayInJapan', () => {
  test('uses the Japan date, not UTC', () => {
    expect(todayInJapan(new Date('2026-12-15T14:59:00Z'))).toBe('2026-12-15');
    expect(todayInJapan(new Date('2026-12-15T15:00:00Z'))).toBe('2026-12-16');
  });
});

describe('publishedTopics', () => {
  test('drops future topics and sorts newest first', () => {
    const topics = [
      withDate('topic-a', '2026-12-01'),
      withDate('topic-future', '2026-12-20'),
      withDate('topic-b', '2026-12-10'),
    ];
    expect(publishedTopics(topics, '2026-12-16').map((t) => t.id)).toEqual(['topic-b', 'topic-a']);
  });
});

describe('agent files', () => {
  const topics = [withDate('topic-b', '2026-12-10'), withDate('topic-a', '2026-12-01')];

  test('robots.txt allows everything but the API and points to the sitemap', () => {
    const robots = buildRobotsTxt();
    expect(robots).toContain('User-agent: *\nAllow: /\nDisallow: /api/');
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  test('sitemap lists the home page and each topic page', () => {
    const xml = buildSitemapXml(topics);
    expect(xml).toContain(`<loc>${SITE_URL}/</loc>\n    <lastmod>2026-12-10</lastmod>`);
    expect(xml).toContain(`<loc>${SITE_URL}/topics/topic-a</loc>\n    <lastmod>2026-12-01</lastmod>`);
    expect(xml.match(/<url>/g)).toHaveLength(4);
  });

  test('llms.txt links each topic to its Markdown copy under its category', () => {
    const llms = buildLlmsTxt(topics);
    expect(llms.startsWith('# Curio\n\n> ')).toBe(true);
    expect(llms).toContain(`](${SITE_URL}/topics/topic-a.md): ${sample.titleJa}`);
  });

  test('topic Markdown carries every sentence with its translation', () => {
    const md = buildTopicMarkdown(sample);
    expect(md.startsWith(`# ${sample.titleEn}\n`)).toBe(true);
    expect(md).toContain(`${SITE_URL}/topics/${sample.id}`);
    for (const sentence of sample.sentences) {
      expect(md).toContain(sentence.english);
      expect(md).toContain(`和訳: ${sentence.japanese}`);
    }
  });
});
