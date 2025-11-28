import { CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { MicrochipPattern } from "./MicrochipPattern";

export const DashboardPreviewSection = () => {
  const features = [
    "Real-time position tracking",
    "P&L analytics and history",
    "Rule configuration panel",
    "Agent activity log",
    "One-click pause/resume",
  ];

  return (
    <section className="py-24 sm:py-32">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Interface
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Complete Control at Your Fingertips
          </h2>
          <ul className="mt-8 space-y-4">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-secondary">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative bg-surface-secondary p-6 rounded-2xl shadow-level-3 overflow-hidden">
          <MicrochipPattern id="dashboard-pattern" className="opacity-20" />
          <Card className="relative p-4 space-y-4 bg-background/80 backdrop-blur-sm">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Positions</h3>
              <Button size="sm" variant="outline" className="text-xs">+ New Rule</Button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-4 gap-2 p-2 rounded-md hover:bg-surface-secondary/50">
                <span>ETH-PERP</span>
                <span className="text-success">Long</span>
                <span className="text-success">+12.4%</span>
                <span>$2,340</span>
              </div>
              <div className="grid grid-cols-4 gap-2 p-2 rounded-md hover:bg-surface-secondary/50">
                <span>BTC-PERP</span>
                <span className="text-destructive">Short</span>
                <span className="text-destructive">-2.1%</span>
                <span>$1,120</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 bg-background/50">
                <p className="text-sm text-muted-foreground">TOTAL P&L</p>
                <p className="text-2xl font-bold text-success mt-1">+$4,230.50</p>
              </Card>
              <Card className="p-4 bg-background/50">
                <p className="text-sm text-muted-foreground">AGENT STATUS</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  <span className="font-semibold">Active</span>
                </div>
              </Card>
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-2">Activity Log</h3>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>10:42 — Opened ETH-PERP Long @ $3,421</p>
                <p>10:38 — Rule triggered: RSI oversold</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};