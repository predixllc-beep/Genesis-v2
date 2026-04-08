"use client";

import { User, Settings, LogOut, Activity, Trophy, Clock, Moon, Sun } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <main className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border pt-4 pb-4 px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">Profile</h1>
        <div className="flex space-x-2">
          {mounted && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          )}
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* User Info */}
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16 border-2 border-primary">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            <AvatarFallback>UN</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">Trader_0x9A</h2>
            <p className="text-sm text-muted-foreground font-mono">Joined April 2026</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-card border-border shadow-sm flex flex-col items-center justify-center text-center space-y-1">
            <Trophy className="w-5 h-5 text-yellow-500 mb-1" />
            <p className="text-2xl font-mono font-bold">68%</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Win Rate</p>
          </Card>
          <Card className="p-4 bg-card border-border shadow-sm flex flex-col items-center justify-center text-center space-y-1">
            <Activity className="w-5 h-5 text-blue-500 mb-1" />
            <p className="text-2xl font-mono font-bold">142</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Total Trades</p>
          </Card>
        </div>

        {/* Recent Activity (Dummy) */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent Activity</h2>
          
          <Card className="p-0 bg-card border-border shadow-sm overflow-hidden">
            <div className="divide-y divide-border/50">
              {[
                { action: "Bought YES", market: "Will Bitcoin reach $100k...", amount: "$500.00", time: "2h ago", color: "text-yes" },
                { action: "Sold NO", market: "Will the Fed cut rates...", amount: "+$120.50", time: "1d ago", color: "text-no" },
                { action: "Bought NO", market: "Will AI surpass human...", amount: "$300.00", time: "3d ago", color: "text-no" },
              ].map((item, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        <span className={item.color}>{item.action}</span>
                      </p>
                      <p className="text-xs text-muted-foreground truncate w-40">{item.market}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono font-bold">{item.amount}</p>
                    <p className="text-[10px] text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20">
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </div>
    </main>
  );
}
