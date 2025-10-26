import { timelineEvents } from './data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Clock } from 'lucide-react';

export default function TimelinePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <Clock className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Chronology of Shadows</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          From the birth of the first operative to the rise of AI warfare — trace the timeline of conflict, deception, and legacy. Each decade redefines what it means to fight, survive, and believe.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto pl-8">
        <div className="absolute left-8 top-0 h-full w-px bg-border -translate-x-px"></div>
        
        {timelineEvents.map((event, index) => (
          <div key={index} className="relative mb-12 pl-8">
            <div className="absolute -left-0 top-1.5">
              <div className="w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center font-bold font-headline text-lg text-primary z-10 relative">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
            </div>
            <p className="text-2xl font-bold font-headline text-primary mb-1">{event.year}</p>
            <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
            <p className="text-muted-foreground">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
