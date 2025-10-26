import { Github, Twitter } from 'lucide-react';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Stealth Portal. All Rights Reserved.
          </p>
           <p className="text-xs text-muted-foreground/50">
            This is a fictional website for portfolio purposes and is not affiliated with Konami.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label="Twitter"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Twitter className="size-5" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
