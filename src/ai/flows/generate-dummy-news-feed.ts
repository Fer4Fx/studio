'use server';

/**
 * @fileOverview A dummy news feed generator for when the AI service is unavailable.
 *
 * - generateDummyNewsFeed - A function that returns a list of dummy news articles.
 */

import type { GenerateAINewsFeedInput, GenerateAINewsFeedOutput } from './generate-ai-news-feed';

export async function generateDummyNewsFeed(input: GenerateAINewsFeedInput): Promise<GenerateAINewsFeedOutput> {
  const articles = Array.from({ length: input.numArticles || 3 }, (_, i) => ({
    title: `Dummy Article ${i + 1}: The Legacy of Stealth`,
    link: '#',
    summary: 'This is a placeholder summary for a dummy news article. The AI news feed is currently unavailable. Please set the GEMINI_API_KEY environment variable to enable it.',
  }));

  return { articles };
}
