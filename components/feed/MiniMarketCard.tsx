import Link from "next/link";
import { motion } from "motion/react";
import { Clock, CheckCircle2 } from "lucide-react";

interface MiniMarketCardProps {
  id: string;
  title: string;
  type: "closing" | "resolved";
  timeLeft?: string;
  result?: string;
  probability?: number;
}

export function MiniMarketCard({ id, title, type, timeLeft, result, probability }: MiniMarketCardProps) {
  return (
    <Link href={`/market/${id}`}>
      <motion.div
        whileTap={{ scale: 0.97 }}
        className={`w-[150px] h-[90px] rounded-[12px] p-3 flex flex-col justify-between shadow-sm border border-border/50 ${
          type === "resolved" ? "bg-secondary/50 opacity-80" : "bg-card"
        }`}
      >
        <div>
          <div className="flex items-center space-x-1 mb-1">
            {type === "closing" ? (
              <>
                <Clock className="w-3 h-3 text-[#F59E0B]" />
                <span className="text-[10px] font-bold text-[#F59E0B] uppercase tracking-wider">
                  {timeLeft}
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Resolved
                </span>
              </>
            )}
          </div>
          <p className="text-xs font-medium leading-tight line-clamp-2 text-foreground">
            {title}
          </p>
        </div>

        {type === "closing" && probability !== undefined ? (
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Leading</span>
              <span className="font-mono font-bold">{(probability * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary" 
                style={{ width: `${probability * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-muted-foreground">Result</span>
            <span className="text-xs font-bold text-foreground">{result}</span>
          </div>
        )}
      </motion.div>
    </Link>
  );
}
