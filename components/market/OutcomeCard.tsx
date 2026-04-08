import { motion } from "motion/react";

interface OutcomeCardProps {
  title: string;
  probability: number;
  price: number;
  onTradeClick: () => void;
}

export function OutcomeCard({ title, probability, price, onTradeClick }: OutcomeCardProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-card rounded-[16px] shadow-sm border border-border/30 mb-3">
      <div className="flex-1 pr-4">
        <div className="flex justify-between items-end mb-2">
          <h4 className="font-semibold text-sm text-foreground">{title}</h4>
          <span className="font-mono font-bold text-primary">{(probability * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${probability * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-primary"
          />
        </div>
      </div>
      
      <button 
        onClick={onTradeClick}
        className="shrink-0 flex flex-col items-center justify-center w-16 h-12 bg-secondary hover:bg-secondary/80 rounded-xl transition-colors border border-border/50"
      >
        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Trade</span>
        <span className="font-mono text-sm font-bold text-primary">${price.toFixed(2)}</span>
      </button>
    </div>
  );
}
