'use server';

/**
 * @fileOverview An AI-curated news feed for Metal Gear franchise updates.
 *
 * - generateAINewsFeed - A function that generates the news feed.
 * - GenerateAINewsFeedInput - The input type for the generateAINewsFeed function.
 * - GenerateAINewsFeedOutput - The return type for the generateAINewsFeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { generateDummyNewsFeed } from './generate-dummy-news-feed';

const GenerateAINewsFeedInputSchema = z.object({
  query: z
    .string()
    .default('Metal Gear Solid')
    .describe('The search query for news articles.'),
  numArticles: z.number().default(5).describe('The number of articles to fetch.'),
});
export type GenerateAINewsFeedInput = z.infer<typeof GenerateAINewsFeedInputSchema>;

const GenerateAINewsFeedOutputSchema = z.object({
  articles: z.array(
    z.object({
      title: z.string().describe('The title of the article.'),
      link: z.string().url().describe('The URL of the article.'),
      summary: z.string().describe('A brief summary of the article.'),
    })
  ).
describe('A list of news articles.'),
});
export type GenerateAINewsFeedOutput = z.infer<typeof GenerateAINewsFeedOutputSchema>;

export async function generateAINewsFeed(input: GenerateAINewsFeedInput): Promise<GenerateAINewsFeedOutput> {
    if (!process.env.GEMINI_API_KEY) {
    return generateDummyNewsFeed(input);
  }
  try {
    return await generateAINewsFeedFlow(input);
  } catch (e) {
    console.error(e);
    return generateDummyNewsFeed(input);
  }
}

const prompt = ai.definePrompt({
  name: 'generateAINewsFeedPrompt',
  input: {schema: GenerateAINewsFeedInputSchema},
  output: {schema: GenerateAINewsFeedOutputSchema},
  prompt: `You are a news aggregator specializing in curating gaming news, specifically for the Metal Gear franchise.  You will be provided a query and the number of articles to return.

  Aggregate the news articles and provide a brief summary for each.

  Query: {{{query}}}
  Number of Articles: {{{numArticles}}}

  Ensure the articles are relevant and from reputable sources.

  Return the articles in the following JSON format:
  {
    "articles": [
      {
        "title": "Article Title",
        "link": "Article URL",
        "summary": "Brief summary of the article."
      }
    ]
  }`,
});

const generateAINewsFeedFlow = ai.defineFlow(
  {
    name: 'generateAINewsFeedFlow',
    inputSchema: GenerateAINewsFeedInputSchema,
    outputSchema: GenerateAINewsFeedOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
