"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface QuickTradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  outcomeTitle: string;
  probability: number;
  currentPrice: number;
  balance: number;
  onTrade: (amount: number) => void;
}

export function QuickTradeModal({
  isOpen,
  onClose,
  outcomeTitle,
  probability,
  currentPrice,
  balance,
  onTrade
}: QuickTradeModalProps) {
  const [amount, setAmount] = useState<string>("10");
  const [confidence, setConfidence] = useState([50]);

  const numAmount = parseFloat(amount || "0");
  const estimatedReturn = numAmount > 0 ? (numAmount / currentPrice).toFixed(2) : "0.00";

  const handleTrade = () => {
    if (numAmount > 0 && numAmount <= balance) {
      onTrade(numAmount);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-[340px] bg-card rounded-[20px] shadow-2xl border border-border/50 p-6 pointer-events-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground">Quick Trade</h3>
                  <p className="text-sm text-muted-foreground">{outcomeTitle}</p>
                </div>
                <button onClick={onClose} className="p-2 bg-secondary rounded-full text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Amount Input */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">Amount ($)</span>
                    <span className="text-muted-foreground font-medium">Bal: ${balance.toLocaleString()}</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">$</span>
                    <Input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-8 font-mono text-2xl h-14 bg-secondary/50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-primary"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Estimated Return */}
                <div className="flex justify-between items-center p-4 bg-secondary/30 rounded-xl border border-border/50">
                  <span className="text-sm text-muted-foreground font-medium">Estimated Return</span>
                  <div className="text-right">
                    <span className="font-mono font-bold text-xl text-primary">{estimatedReturn}</span>
                    <span className="text-xs text-muted-foreground ml-1">shares</span>
                  </div>
                </div>

                {/* Actions */}
                <Button 
                  className="w-full h-14 text-lg font-bold bg-secondary hover:bg-secondary/80 text-primary rounded-xl shadow-sm border border-border/50"
                  onClick={handleTrade}
                  disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
                >
                  Confirm Trade
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
