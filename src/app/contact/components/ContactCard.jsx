import {
  Copy,
  Check,
} from "lucide-react";

export default function ContactCard({
  card,
  copied,
  onCopy,
}) {
  const Icon = card.icon;

  return (
    <div className={`p-5 rounded-2xl bg-[#0c1018] border border-white/5 hover:border-purple-500/40 transition-all flex items-center gap-4 group ${
      card.type !== "location" ? "justify-between" : ""
    }`}>

      <div className="flex items-center gap-4 min-w-0">

        <div className="w-11 h-11 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
          <Icon size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-slate-400 font-medium">
            {card.label}
          </p>

          {card.href ? (
            <a
              href={card.href}
              className="text-sm font-semibold text-white hover:text-purple-300 transition-colors truncate block"
            >
              {card.value}
            </a>
          ) : (
            <p className="text-sm font-semibold text-white">
              {card.value}
            </p>
          )}
        </div>

      </div>

      {card.type !== "location" && (
        <button
          onClick={() => onCopy(card.value, card.type)}
          className="p-2 rounded-xl bg-white/5 hover:bg-purple-600/20 text-slate-400 hover:text-purple-300 border border-white/5 hover:border-purple-500/30 transition-all shrink-0"
          title={`Copy ${card.label}`}
          aria-label={`Copy ${card.label}`}
        >
          {copied ? (
            <Check size={15} className="text-emerald-400" />
          ) : (
            <Copy size={15} />
          )}
        </button>
      )}

    </div>
  );
}