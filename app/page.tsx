"use client";

import { useState } from "react";
import { Sparkles, Search } from "lucide-react";
import { useStore, getMarketPrices, Market, Outcome } from "@/store/useStore";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { HeroCard } from "@/components/feed/HeroCard";
import { MiniMarketCard } from "@/components/feed/MiniMarketCard";
import { MarketCard } from "@/components/feed/MarketCard";
import { LiveFeedSection } from "@/components/feed/LiveFeedSection";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", "Politics", "Crypto", "Sports", "Tech"];

export default function HomePage() {
  const { portfolio, getRankedMarkets } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const markets = getRankedMarkets();

  const filteredMarkets = markets.filter((m: Market) => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Separate markets for different sections
  const heroMarket = selectedCategory === "All" ? markets[0] : filteredMarkets[0];
  const heroPrices = heroMarket ? getMarketPrices(heroMarket) : {};
  const heroLeadingOutcomeId = Object.keys(heroPrices).length > 0 ? Object.keys(heroPrices).reduce((a, b) => heroPrices[a] > heroPrices[b] ? a : b) : '';
  const heroLeadingOutcome = heroMarket?.outcomes.find((o: Outcome) => o.id === heroLeadingOutcomeId);

  const miniMarkets = markets.slice(1, 4);
  const feedMarkets = selectedCategory === "All" && !searchQuery ? filteredMarkets.slice(1) : filteredMarkets;

  return (
    <main className="flex flex-col min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md pt-4 pb-3 px-4 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">Genesis</h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Balance</p>
            <p className="font-mono font-bold text-lg text-foreground">${portfolio.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search markets..." 
            className="pl-9 bg-card border-border/50 h-10 rounded-full shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Categories */}
        <ScrollArea className="w-full whitespace-nowrap pb-2">
          <div className="flex w-max space-x-2">
            {CATEGORIES.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                className="rounded-full h-8"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="invisible" />
        </ScrollArea>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* 1. HERO CARD */}
        {heroMarket && !searchQuery && selectedCategory === "All" && (
          <HeroCard 
            market={heroMarket} 
            leadingOutcomeTitle={heroLeadingOutcome?.title || ''}
            leadingProbability={heroPrices[heroLeadingOutcomeId] || 0}
          />
        )}

        {/* 2. MINI CARDS ROW */}
        {!searchQuery && selectedCategory === "All" && (
          <div className="mb-6">
            <ScrollArea className="w-full whitespace-nowrap px-4">
              <div className="flex w-max space-x-3 pb-4">
                {miniMarkets.map((market: Market, i: number) => {
                  const prices = getMarketPrices(market);
                  const leadingId = Object.keys(prices).reduce((a, b) => prices[a] > prices[b] ? a : b);
                  
                  return (
                    <MiniMarketCard
                      key={market.id}
                      id={market.id}
                      title={market.title}
                      type={i === 0 ? "closing" : "resolved"}
                      timeLeft={i === 0 ? "2h 14m" : undefined}
                      result={i !== 0 ? market.outcomes[0].title : undefined}
                      probability={prices[leadingId]}
                    />
                  );
                })}
              </div>
              <ScrollBar orientation="horizontal" className="invisible" />
            </ScrollArea>
          </div>
        )}

        {/* 3. LIVE FEED SECTION (INLINE) */}
        {!searchQuery && selectedCategory === "All" && <LiveFeedSection />}

        {/* 4. MAIN FEED */}
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {searchQuery ? "Search Results" : selectedCategory !== "All" ? `${selectedCategory} Markets` : "Trending Markets"}
            </h2>
          </div>

          {feedMarkets.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              No markets found.
            </div>
          ) : (
            feedMarkets.map((market: Market, index: number) => (
              <MarketCard 
                key={market.id} 
                market={market} 
                prices={getMarketPrices(market)} 
                index={index} 
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
