import { timelineEvents } from './data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Clock } from 'lucide-react';

export default function TimelinePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <Clock className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Franchise History</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Follow the sprawling, decades-long narrative of the series. From the height of the Cold War to a dystopian future, uncover the events that shaped a legend.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
        
        {timelineEvents.map((event, index) => (
          <div key={index} className="relative mb-8">
            <div className="flex items-center">
              <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                <Card className={`group bg-card/50 hover:bg-card transition-colors duration-300 w-full`}>
                  <CardHeader>
                    <CardTitle className="text-primary">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center font-bold font-headline text-lg text-primary">
                {event.year}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
