import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ImageIcon } from 'lucide-react';

export default function MediaPage() {
  const screenshots = PlaceHolderImages.filter(img => img.imageHint.includes('action') || img.imageHint.includes('scene'));
  const conceptArt = PlaceHolderImages.filter(img => img.imageHint.includes('concept') || img.imageHint.includes('weapon') || img.imageHint.includes('soldier'));

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <ImageIcon className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Archive Visuals & Sound</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Step inside the visual memory of Metal Legacy. Watch trailers, explore concept renders, and listen to the sounds that defined an era of tactical art and storytelling.
        </p>
      </div>

      <Tabs defaultValue="screenshots" className="w-full">
        <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="screenshots">Images</TabsTrigger>
          <TabsTrigger value="concept-art">Audio</TabsTrigger>
        </TabsList>
        <TabsContent value="videos">
            <p className="text-center text-muted-foreground">Mission teasers, retrospectives, behind-the-scenes.</p>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {screenshots.slice(0,3).map((image) => (
                <div key={image.id} className="group relative aspect-video overflow-hidden rounded-lg">
                    <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                </div>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="screenshots">
          <p className="text-center text-muted-foreground">High-res artwork, in-game captures, poster collections.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {screenshots.map((image) => (
              <div key={image.id} className="group relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="concept-art">
          <p className="text-center text-muted-foreground">Ambient soundtracks, radio chatter, and tactical themes.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {conceptArt.map((image) => (
              <div key={image.id} className="group relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                   sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
