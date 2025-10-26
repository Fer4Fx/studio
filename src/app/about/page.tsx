import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BookUser, Mail, MessageSquare } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <BookUser className="size-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">About Stealth Portal</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          A fan-driven project dedicated to celebrating the legacy of one of the most influential video game series ever created.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-4">
            <p>
              Stealth Portal was created out of a deep appreciation for the tactical espionage action series that has captivated players for decades. Our goal is to provide a comprehensive, modern, and immersive hub for both veterans and newcomers to the franchise.
            </p>
            <p>
              This portal serves as a central repository for game information, historical timelines, media, and the latest news, all presented with a design that honors the series' unique cinematic and military-tech aesthetic.
            </p>
            <p>
              This is a non-commercial, fan-made project. All content is for informational and entertainment purposes only.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Mail /> Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <Input type="email" placeholder="Your Email Address" aria-label="Email Address" />
              <Input type="text" placeholder="Subject" aria-label="Subject" />
              <Textarea placeholder="Your message..." aria-label="Message" rows={5} />
              <Button type="submit" className="w-full">
                Send Message <MessageSquare className="ml-2 size-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
