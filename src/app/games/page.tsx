import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { games } from './data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Gamepad2 } from 'lucide-react';

export default function GamesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <Gamepad2 className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">The Game Series</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Dive into the rich history of the franchise, from its 8-bit origins to its cinematic modern-day masterpieces. Each title represents a pivotal chapter in a sprawling saga of war, philosophy, and espionage.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {games.map((game) => {
          const gameImage = PlaceHolderImages.find((img) => img.id === game.coverImage.id);
          return (
            <Link href={`/games/${game.slug}`} key={game.slug} className="group">
              <Card className="overflow-hidden h-full flex flex-col bg-card/50 hover:bg-card hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full">
                  {gameImage && (
                    <Image
                      src={gameImage.imageUrl}
                      alt={game.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={gameImage.imageHint}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  )}
                </div>
                <CardHeader>
                  <CardTitle>{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{game.description}</p>
                </CardContent>
                <div className="p-4 pt-0">
                  <p className="text-xs text-muted-foreground">{game.releaseDate}</p>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
