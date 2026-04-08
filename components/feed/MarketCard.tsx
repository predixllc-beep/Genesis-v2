import Link from "next/link";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Brain, Clock, Bitcoin, Trophy, Landmark, Laptop } from "lucide-react";
import { Market } from "@/store/useStore";
import { useCountdown, formatCountdown } from "@/lib/useCountdown";

interface MarketCardProps {
  market: Market;
  prices: Record<string, number>;
  index: number;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'crypto': return <Bitcoin className="w-3 h-3" />;
    case 'sports': return <Trophy className="w-3 h-3" />;
    case 'politics': return <Landmark className="w-3 h-3" />;
    case 'tech': return <Laptop className="w-3 h-3" />;
    default: return null;
  }
};

export function MarketCard({ market, prices, index }: MarketCardProps) {
  // Find the leading outcome
  const leadingOutcomeId = Object.keys(prices).reduce((a, b) => prices[a] > prices[b] ? a : b);
  const leadingProbability = prices[leadingOutcomeId];
  const leadingOutcome = market.outcomes.find(o => o.id === leadingOutcomeId);
  const timeLeft = useCountdown(market.endDate);

  // Determine momentum (mocked based on probability for now)
  const isUp = leadingProbability > 0.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileTap={{ scale: 0.97 }}
      className="mb-4"
    >
      <Link href={`/market/${market.id}`}>
        <div className="p-4 bg-card rounded-[16px] shadow-sm border border-border/30 hover:border-border/80 transition-colors">
          {/* Top */}
          <div className="flex justify-between items-start mb-3">
            <div className="pr-4">
              <div className="flex items-center space-x-2 mb-1">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  {getCategoryIcon(market.category)}
                  <p className="text-[10px] uppercase tracking-wider font-semibold">
                    {market.category}
                  </p>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground/70">
                  <Clock className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold">{formatCountdown(timeLeft)}</span>
                </div>
              </div>
              <h3 className="font-semibold text-sm leading-snug line-clamp-2 text-foreground">
                {market.title}
              </h3>
            </div>
            {/* Mini Sparkline placeholder */}
            <div className="w-12 h-8 flex items-center justify-center opacity-50 shrink-0">
              <svg viewBox="0 0 100 30" className="w-full h-full stroke-primary fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={isUp ? "M0,25 L20,20 L40,22 L60,10 L80,15 L100,5" : "M0,5 L20,10 L40,8 L60,20 L80,15 L100,25"} />
              </svg>
            </div>
          </div>

          {/* Center: Probability Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-end mb-1.5">
              <span className="text-xs font-medium text-foreground">
                {leadingOutcome?.title}
              </span>
              <div className="flex items-center space-x-1">
                {isUp ? (
                  <TrendingUp className="w-3.5 h-3.5 text-[#16C784]" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-[#EA3943]" />
                )}
                <span className="text-lg font-mono font-bold text-primary">
                  {(leadingProbability * 100).toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500`}
                style={{ width: `${leadingProbability * 100}%`, backgroundColor: isUp ? '#16C784' : 'var(--primary)' }}
              />
            </div>
          </div>

          {/* Bottom */}
          <div className="flex justify-between items-center pt-3 border-t border-border/40">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono text-muted-foreground">
                ${(market.volume / 1000000).toFixed(1)}M Vol
              </span>
              {market.volume > 3000000 && (
                <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Whale Active
                </span>
              )}
            </div>
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Brain className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                AI {market.sentimentScore}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
