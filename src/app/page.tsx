import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowRight,
  BookUser,
  Gamepad2,
  Image as ImageIcon,
  Newspaper,
  Swords,
  Clock,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { generateAINewsFeed } from '@/ai/flows/generate-ai-news-feed';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { games } from './games/data';

const navCards = [
  {
    href: '/games',
    title: 'Game Series',
    description: 'Explore the legendary saga.',
    icon: <Gamepad2 className="size-8 text-accent" />,
  },
  {
    href: '/news',
    title: 'Field Reports',
    description: 'The latest field intelligence.',
    icon: <Newspaper className="size-8 text-accent" />,
  },
  {
    href: '/media',
    title: 'Archive Visuals',
    description: 'Declassified assets and visuals.',
    icon: <ImageIcon className="size-8 text-accent" />,
  },
  {
    href: '/timeline',
    title: 'Chronology',
    description: 'Uncover the complete timeline.',
    icon: <Clock className="size-8 text-accent" />,
  },
  {
    href: '/about',
    title: 'About',
    description: 'Learn more about this project.',
    icon: <BookUser className="size-8 text-accent" />,
  },
];

async function NewsFeed() {
  const newsFeed = await generateAINewsFeed({
    query: 'Metal Gear Solid news',
    numArticles: 3,
  });

  return (
    <div className="space-y-4">
      {newsFeed.articles.map((article, index) => (
        <Card
          key={index}
          className="bg-card/50 hover:bg-card transition-colors duration-300"
        >
          <CardHeader>
            <CardTitle className="text-lg font-semibold tracking-tight">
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
            <p className="text-muted-foreground text-sm">{article.summary}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  const featuredGames = games.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center space-y-6 p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg animate-fade-in-up">
            Metal Legacy: Tactical Archives
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl drop-shadow-md animate-fade-in-up animation-delay-300">
            Welcome to Metal Legacy, a digital archive celebrating decades of tactical espionage, legendary operatives, and the evolution of stealth itself.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground animate-fade-in-up animation-delay-600"
          >
            <Link href="/games">
              Enter the archives <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-20">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {navCards.map((card) => (
            <Link href={card.href} key={card.href} className="group block">
              <Card className="h-full flex flex-col justify-between hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {card.icon}
                    <CardTitle className="text-xl font-bold">
                      {card.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold font-headline mb-8 flex items-center gap-3">
            <Newspaper className="text-primary" /> Field Reports & Updates
          </h2>
          <NewsFeed />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-8 flex items-center gap-3">
            <Swords className="text-primary" /> Featured Operations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredGames.map((game) => {
              const gameImage = PlaceHolderImages.find(
                (img) => img.id === game.coverImage.id
              );
              return (
                <Link href={`/games/${game.slug}`} key={game.slug} className="group">
                  <Card className="overflow-hidden h-full flex flex-col">
                    <div className="relative h-80 w-full">
                      {gameImage && (
                        <Image
                          src={gameImage.imageUrl}
                          alt={game.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          data-ai-hint={gameImage.imageHint}
                        />
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle>{game.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{game.releaseDate}</p>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
