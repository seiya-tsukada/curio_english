import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import type { TopicFile } from './src/content/schema';
import {
  SITE_URL,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  buildTopicMarkdown,
  publishedTopics,
  todayInJapan,
  topicMarkdownPath,
} from './src/content/siteFiles';
import { validateTopicFiles } from './src/content/validate';

const TOPICS_DIR = path.resolve(import.meta.dirname, 'content/topics');

/** Fails the build (and reports in dev) when content/topics/*.json is invalid. */
function validateContent(): Plugin {
  const run = (): string[] => {
    const parseErrors: string[] = [];
    const files = fs
      .readdirSync(TOPICS_DIR)
      .filter((name) => name.endsWith('.json'))
      .flatMap((fileName) => {
        try {
          const raw = fs.readFileSync(path.join(TOPICS_DIR, fileName), 'utf8');
          return [{ fileName, data: JSON.parse(raw) as unknown }];
        } catch (error) {
          parseErrors.push(`${fileName}: ${(error as Error).message}`);
          return [];
        }
      });
    return [...parseErrors, ...validateTopicFiles(files)];
  };

  return {
    name: 'validate-content',
    buildStart() {
      const errors = run();
      if (errors.length > 0) {
        this.error(`Invalid content:\n\n${errors.join('\n\n')}`);
      }
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(TOPICS_DIR)) return;
      const errors = run();
      if (errors.length > 0) {
        server.config.logger.error(`Invalid content:\n\n${errors.join('\n\n')}`);
      }
    },
  };
}

/** Absolute URLs are required in social meta tags (crawlers ignore relative og:image). */
function socialMeta(): Plugin {
  const imageUrl = `${SITE_URL}/og-image.png`;
  return {
    name: 'social-meta',
    transformIndexHtml() {
      const meta = (attr: 'property' | 'name', key: string, content: string) => ({
        tag: 'meta',
        attrs: { [attr]: key, content },
        injectTo: 'head' as const,
      });
      // No og:url / canonical: every route serves the same HTML, so pointing
      // them at "/" would collapse shared topic links into the home page.
      return [
        meta('property', 'og:image', imageUrl),
        meta('name', 'twitter:image', imageUrl),
      ];
    },
  };
}

/**
 * Emits robots.txt, sitemap.xml, llms.txt and a Markdown copy of each published
 * article, so crawlers and AI agents that do not run JavaScript can read the
 * content. Built from content/topics (already validated by validateContent).
 * Topics with a future publishedAt appear from the first build on or after
 * that date (in Japan time).
 */
function agentFiles(): Plugin {
  return {
    name: 'agent-files',
    apply: 'build',
    generateBundle() {
      const all = fs
        .readdirSync(TOPICS_DIR)
        .filter((name) => name.endsWith('.json'))
        .map((name) => JSON.parse(fs.readFileSync(path.join(TOPICS_DIR, name), 'utf8')) as TopicFile);
      const topics = publishedTopics(all, todayInJapan());
      const emit = (fileName: string, source: string) =>
        this.emitFile({ type: 'asset', fileName, source });
      emit('robots.txt', buildRobotsTxt());
      emit('sitemap.xml', buildSitemapXml(topics));
      emit('llms.txt', buildLlmsTxt(topics));
      for (const topic of topics) emit(topicMarkdownPath(topic.id), buildTopicMarkdown(topic));
    },
  };
}

export default defineConfig({
  plugins: [validateContent(), socialMeta(), agentFiles(), react(), tailwindcss()],
});
