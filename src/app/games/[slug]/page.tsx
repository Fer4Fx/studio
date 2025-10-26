import { games } from '../data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Monitor, Gamepad } from 'lucide-react';

type GamePageProps = {
  params: {
    slug: string;
  };
};

export default function GamePage({ params }: GamePageProps) {
  const game = games.find((g) => g.slug === params.slug);

  if (!game) {
    notFound();
  }

  const coverImage = PlaceHolderImages.find((img) => img.id === game.coverImage.id);

  return (
    <div>
      <section className="relative h-[40vh] md:h-[50vh] w-full">
        {coverImage && (
          <Image
            src={coverImage.imageUrl}
            alt={game.title}
            fill
            className="object-cover object-top"
            priority
            data-ai-hint={coverImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-12 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground drop-shadow-md">
            {game.title}
          </h1>
          <p className="text-xl text-muted-foreground mt-2">{game.releaseDate}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold font-headline mb-4">Mission Briefing</h2>
            <p className="text-lg text-muted-foreground whitespace-pre-line leading-relaxed">
              {game.longDescription}
            </p>
          </div>
          <div>
            <Card className="p-6 bg-card/50">
              <h3 className="text-xl font-bold font-headline mb-4">Game Details</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2 mb-2">
                    <Monitor className="size-4" /> Platforms
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {game.platforms.map((platform) => (
                      <Badge key={platform} variant="secondary">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
                 <div>
                  <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2 mb-2">
                    <Gamepad className="size-4" /> Genre
                  </h4>
                  <p className="text-foreground">Stealth, Action-Adventure</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold font-headline mb-8">Declassified Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {game.gallery.map((galleryItem) => {
              const galleryImage = PlaceHolderImages.find((img) => img.id === galleryItem.id);
              if (!galleryImage) return null;
              return (
                <div key={galleryItem.id} className="relative aspect-video rounded-lg overflow-hidden group">
                  <Image
                    src={galleryImage.imageUrl}
                    alt={galleryImage.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={galleryImage.imageHint}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return games.map((game) => ({
    slug: game.slug,
  }));
}
