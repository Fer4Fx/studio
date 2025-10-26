import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookUser, MessageSquare } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <BookUser className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">About the Project</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
         Metal Legacy is a fan-made tribute inspired by decades of tactical storytelling.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8 text-center">
        <Card className="bg-card/50">
          <CardContent className="text-muted-foreground space-y-4 p-6">
            <p>
             Built to preserve and celebrate the evolution of stealth, philosophy, and digital warfare, this site serves as a living archive — a place for fans, historians, and dreamers.
            </p>
            <p>
             We do not host copyrighted materials. All visual and written content is original, designed to honor the legacy responsibly.
            </p>
             <p className="text-foreground italic">
              In war, information is the ultimate weapon. Here, it becomes memory.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle>
              Credits
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-2">
            <p>Created by enthusiasts of tactical design and cyber aesthetics.</p>
            <p>Powered by Firebase, open data, and creative passion.</p>
            <p className="text-xs mt-4">Not affiliated with Konami or the official Metal Gear franchise.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
