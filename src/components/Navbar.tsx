import { Cpu } from "lucide-react";
import { Button } from "./ui/button";

export const Navbar = () => {
  const navLinks = ["Features", "How It Works", "Pricing", "Docs"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-background/85 backdrop-blur-lg">
      <div className="container flex items-center justify-between h-full">
        <a href="#" className="flex items-center gap-2">
          <Cpu className="w-6 h-6 text-primary" />
          <span className="font-heading font-bold text-xl text-foreground">
            NEURACHAIN
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-sm text-secondary hover:text-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
            Launch App
          </Button>
          <Button className="font-semibold">Connect Wallet</Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </header>
  );
};