import { generateAINewsFeed } from '@/ai/flows/generate-ai-news-feed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Newspaper } from 'lucide-react';
import Link from 'next/link';

async function NewsPageContent() {
  // Fetch more articles for the dedicated news page
  const newsFeed = await generateAINewsFeed({
    query: 'Metal Gear Solid franchise news and updates',
    numArticles: 10,
  });

  return (
    <div className="space-y-6">
      {newsFeed.articles.map((article, index) => (
        <Card key={index} className="bg-card/50 hover:bg-card transition-colors duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold tracking-tight">
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                {article.title}
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{article.summary}</p>
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline mt-4 inline-block"
            >
              Read Full Article &rarr;
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <Newspaper className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Latest Intel</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Your centralized hub for all breaking news, announcements, and updates from the world of tactical espionage operations.
        </p>
      </div>
      <NewsPageContent />
    </div>
  );
}
