import { Cpu, Twitter, Send, MessageSquare } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2">
              <Cpu className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold text-xl text-background">
                NEURACHAIN
              </span>
            </a>
            <p className="text-sm text-muted-foreground">
              AI-powered trading infrastructure.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary"><Twitter /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Send /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><MessageSquare /></a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Features</a></li>
              <li><a href="#" className="hover:text-primary">Pricing</a></li>
              <li><a href="#" className="hover:text-primary">Documentation</a></li>
              <li><a href="#" className="hover:text-primary">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Tutorials</a></li>
              <li><a href="#" className="hover:text-primary">API Reference</a></li>
              <li><a href="#" className="hover:text-primary">Status Page</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Risk Disclosure</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/10 text-sm text-muted-foreground flex flex-col sm:flex-row justify-between items-center">
          <p>&copy; 2025 Neurachain. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built for traders, by traders.</p>
        </div>
      </div>
    </footer>
  );
};