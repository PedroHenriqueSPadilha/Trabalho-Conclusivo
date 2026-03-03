// components/RoleCard.tsx
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  items: string[];
  ctaLabel: string;
  onCta: () => void;
};

export default function RoleCard({ title, subtitle, icon, items, ctaLabel, onCta }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] p-5">
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-2xl flex items-center justify-center border border-white/10 bg-white/5">
          {icon}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="text-sm text-white/60 mt-0.5">{subtitle}</p>
            </div>

            <button
              onClick={onCta}
              className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              {ctaLabel} <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid gap-2">
            {items.map((it) => (
              <div key={it} className="flex items-center gap-2 text-sm text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
                {it}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}