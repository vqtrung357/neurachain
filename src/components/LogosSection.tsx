import { Plus } from "lucide-react";

export const LogosSection = () => {
  return (
    <section className="bg-surface-secondary border-y border-border">
      <div className="container flex flex-wrap items-center justify-center gap-x-16 gap-y-8 h-auto md:h-[120px] py-8 md:py-0">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">
          TRADING ON
        </span>
        <div className="flex items-center gap-12 text-2xl font-semibold text-secondary grayscale opacity-75">
          <span>Hyperliquid</span>
          <span>Aster</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <div className="w-6 h-6 border-2 border-dashed border-muted rounded-full flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <span>More coming soon</span>
        </div>
      </div>
    </section>
  );
};