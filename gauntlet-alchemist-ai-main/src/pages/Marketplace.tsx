import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Clock, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface PredictionEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  endTime: string;
  outcomes: Array<{
    id: string;
    label: string;
    probability: number;
    volume: number;
  }>;
  totalVolume: number;
  participants: number;
}

const mockEvents: PredictionEvent[] = [
  {
    id: "1",
    title: "Will Bitcoin reach $120K by March 2025?",
    description: "Predict whether BTC will hit the $120,000 milestone before the end of Q1 2025",
    category: "Crypto",
    endTime: "2025-03-31",
    outcomes: [
      { id: "yes", label: "Yes", probability: 67, volume: 45000 },
      { id: "no", label: "No", probability: 33, volume: 22000 }
    ],
    totalVolume: 67000,
    participants: 342
  },
  {
    id: "2",
    title: "Ethereum 3.0 Launch Date",
    description: "When will Ethereum officially launch version 3.0 with full sharding?",
    category: "Crypto",
    endTime: "2025-12-31",
    outcomes: [
      { id: "q1", label: "Q1 2025", probability: 15, volume: 12000 },
      { id: "q2", label: "Q2 2025", probability: 38, volume: 28000 },
      { id: "q3", label: "Q3 2025", probability: 32, volume: 24000 },
      { id: "later", label: "Later", probability: 15, volume: 11000 }
    ],
    totalVolume: 75000,
    participants: 521
  },
  {
    id: "3",
    title: "League of Legends World Championship 2025",
    description: "Which region will win the Worlds 2025 championship?",
    category: "Gaming",
    endTime: "2025-11-20",
    outcomes: [
      { id: "lck", label: "LCK (Korea)", probability: 45, volume: 89000 },
      { id: "lpl", label: "LPL (China)", probability: 38, volume: 76000 },
      { id: "lcs", label: "LCS (NA)", probability: 10, volume: 20000 },
      { id: "lec", label: "LEC (EU)", probability: 7, volume: 14000 }
    ],
    totalVolume: 199000,
    participants: 1243
  },
  {
    id: "4",
    title: "Solana TVL Surpasses Ethereum",
    description: "Will Solana's Total Value Locked exceed Ethereum's within 2025?",
    category: "Crypto",
    endTime: "2025-12-31",
    outcomes: [
      { id: "yes", label: "Yes", probability: 28, volume: 34000 },
      { id: "no", label: "No", probability: 72, volume: 88000 }
    ],
    totalVolume: 122000,
    participants: 687
  }
];

const Marketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = ["All", "Crypto", "Gaming", "Sports"];

  const filteredEvents = selectedCategory === "All" 
    ? mockEvents 
    : mockEvents.filter(event => event.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="mb-4 text-5xl font-bold text-gradient-primary">
            Prediction Marketplace
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore active markets and make AI-powered predictions
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredEvents.map((event) => (
            <Card 
              key={event.id}
              className="card-gradient border-border/50 p-6 transition-all hover:border-primary/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)]"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <Badge variant="outline" className="mb-2">
                    {event.category}
                  </Badge>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                </div>
              </div>

              <p className="mb-4 text-sm text-muted-foreground">
                {event.description}
              </p>

              {/* Outcomes */}
              <div className="mb-4 space-y-3">
                {event.outcomes.map((outcome) => (
                  <div key={outcome.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{outcome.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-primary font-bold">{outcome.probability}%</span>
                        {outcome.probability > 50 ? (
                          <TrendingUp className="h-4 w-4 text-success" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                    </div>
                    <Progress value={outcome.probability} className="h-2" />
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="mb-4 flex gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>Ends {event.endTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{event.participants} players</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Total Volume</div>
                  <div className="text-lg font-bold text-gradient-primary">
                    ${(event.totalVolume / 1000).toFixed(1)}K
                  </div>
                </div>
                <Button variant="hero" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Place Prediction
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;