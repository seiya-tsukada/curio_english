import { CATEGORIES } from '../data/categories';
import type { TopicFile } from './schema';

/**
 * Canonical public origin. The apex curio-english.net redirects here, and
 * Vercel's own production-URL variable can name the vercel.app or apex domain
 * depending on project settings, so it is fixed in code.
 */
export const SITE_URL = 'https://www.curio-english.net';

const DIFFICULTY_LABELS: Record<TopicFile['difficulty'], string> = {
  beginner: 'Beginner（入門）',
  elementary: 'Elementary（初級）',
  intermediate: 'Intermediate（中級）',
};

/** Today's date (YYYY-MM-DD) in Japan, which is how publishedAt is assigned. */
export function todayInJapan(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Topics visible on the site on `today`, newest first. */
export function publishedTopics(topics: TopicFile[], today: string): TopicFile[] {
  return topics
    .filter((topic) => topic.publishedAt <= today)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}

export const topicPageUrl = (id: string) => `${SITE_URL}/topics/${id}`;
/** Plain-text copy of an article for agents that do not run JavaScript. */
export const topicMarkdownPath = (id: string) => `topics/${id}.md`;

export function buildRobotsTxt(): string {
  return [
    '# Everyone, AI agents and crawlers included, may read every page.',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** `topics` must already be filtered to published ones. */
export function buildSitemapXml(topics: TopicFile[]): string {
  const latest = topics[0]?.publishedAt;
  const entries = [
    { loc: `${SITE_URL}/`, lastmod: latest },
    { loc: `${SITE_URL}/topics`, lastmod: latest },
    ...topics.map((topic) => ({ loc: topicPageUrl(topic.id), lastmod: topic.publishedAt })),
  ];
  const urls = entries.map(({ loc, lastmod }) =>
    [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '  </url>',
    ].join('\n')
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/** Index for AI agents, following https://llmstxt.org. `topics` must be published ones. */
export function buildLlmsTxt(topics: TopicFile[]): string {
  const lines = [
    '# Curio',
    '',
    '> Read a little. Learn a lot. 英語学習者（主に日本語話者）向けの読み物アプリです。宇宙・テクノロジー・歴史・スポーツ・漫画・アニメ・偉人の名言などの雑学を、1記事5文の短い英語で読めます。各文に和訳・単語の意味・役立つフレーズ・日本語の解説が付きます。',
    '',
    `- サイト: ${SITE_URL}/`,
    '- 利用: 無料、登録不要。ブラウザで動き、読んだ記事や保存した単語は端末内にだけ保存されます。',
    '- 難易度: Beginner（入門） / Elementary（初級） / Intermediate（中級）',
    '- 新しい記事はほぼ毎日追加されます。',
    '',
    'アプリの画面は JavaScript で描画されます。記事の本文は、下記の各記事の Markdown 版で読めます。',
    '',
  ];
  for (const category of CATEGORIES) {
    const inCategory = topics.filter((topic) => topic.categoryId === category.id);
    if (inCategory.length === 0) continue;
    lines.push(`## ${category.nameEn}（${category.nameJa}）`, '', category.descriptionJa, '');
    for (const topic of inCategory) {
      lines.push(
        `- [${topic.titleEn}](${SITE_URL}/${topicMarkdownPath(topic.id)}): ${topic.titleJa}（${DIFFICULTY_LABELS[topic.difficulty]}、${topic.publishedAt}）`
      );
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function buildTopicMarkdown(topic: TopicFile): string {
  const category = CATEGORIES.find((c) => c.id === topic.categoryId);
  const lines = [
    `# ${topic.titleEn}`,
    '',
    `${topic.titleJa} — ${topic.subtitleJa}`,
    '',
    `- カテゴリ: ${category ? `${category.nameEn}（${category.nameJa}）` : topic.categoryId}`,
    `- 難易度: ${DIFFICULTY_LABELS[topic.difficulty]}`,
    `- 読む時間: 約${topic.estimatedMinutes}分`,
    `- 公開日: ${topic.publishedAt}`,
    `- アプリで読む: ${topicPageUrl(topic.id)}`,
    '',
    '## Story',
    '',
    topic.sentences.map((s) => s.english).join(' '),
    '',
    topic.sentences.map((s) => s.japanese).join(''),
    '',
  ];
  topic.sentences.forEach((sentence, index) => {
    lines.push(
      `## ${index + 1}. ${sentence.english}`,
      '',
      `和訳: ${sentence.japanese}`,
      '',
      `More: ${sentence.additionalInfoEn}`,
      '',
      `補足: ${sentence.additionalInfoJa}`,
      '',
      '単語:',
      '',
      ...sentence.vocabulary.map(
        (v) => `- ${v.word}（${v.pos}）: ${v.meaningJa}${v.readingNote ? ` ※${v.readingNote}` : ''}`
      ),
      '',
      `フレーズ: ${sentence.usefulPhrase.en} — ${sentence.usefulPhrase.ja}`,
      '',
      `解説: ${sentence.explanationJa}`,
      ''
    );
  });
  return lines.join('\n');
}
