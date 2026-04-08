import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Brain, Clock } from "lucide-react";
import { Market } from "@/store/useStore";
import { useCountdown, formatCountdown } from "@/lib/useCountdown";

interface HeroCardProps {
  market: Market;
  leadingOutcomeTitle: string;
  leadingProbability: number;
}

export function HeroCard({ market, leadingOutcomeTitle, leadingProbability }: HeroCardProps) {
  const timeLeft = useCountdown(market.endDate);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="px-4 mb-5"
    >
      <Link href={`/market/${market.id}`}>
        <div className="relative h-[240px] w-full rounded-[20px] overflow-hidden shadow-sm group">
          {/* Background Image with Gradient Overlay */}
          <Image
            src={market.image}
            alt={market.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          {/* Content */}
          <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
            <div className="flex items-center space-x-2 mb-2">
              <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-wider">
                Featured
              </span>
              <div className="flex items-center space-x-1 px-2 py-0.5 bg-primary/20 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-wider text-blue-200">
                <Brain className="w-3 h-3" />
                <span>AI Score {market.sentimentScore}</span>
              </div>
              <div className="flex items-center space-x-1 px-2 py-0.5 bg-black/40 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-wider text-white/90">
                <Clock className="w-3 h-3" />
                <span>{formatCountdown(timeLeft)}</span>
              </div>
            </div>
            
            <h2 className="text-xl font-bold leading-tight mb-4 line-clamp-2 text-white">
              {market.title}
            </h2>
            
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-white/70 uppercase tracking-wider mb-0.5">Leading Outcome</p>
                  <p className="text-sm font-medium text-white">{leadingOutcomeTitle}</p>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-[#16C784]" />
                  <span className="text-2xl font-mono font-bold text-white">
                    {(leadingProbability * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              
              {/* Probability Bar */}
              <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${leadingProbability * 100}%` }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
