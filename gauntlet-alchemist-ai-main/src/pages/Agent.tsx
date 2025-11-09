import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Sparkles, 
  TrendingUp, 
  Brain, 
  Trophy, 
  Target,
  Zap,
  Award,
  BarChart3
} from "lucide-react";

const Agent = () => {
  // Mock agent data
  const agentData = {
    name: "Phoenix Oracle",
    level: 12,
    experience: 67,
    nextLevelXP: 100,
    accuracy: 87,
    totalPredictions: 156,
    correctPredictions: 136,
    winStreak: 8,
    specializations: ["Crypto", "DeFi"],
    rank: 247,
    totalEarnings: 4580,
    recentPredictions: [
      { event: "BTC $120K by Q1", outcome: "Yes", result: "Won", profit: 450 },
      { event: "ETH 3.0 Launch", outcome: "Q2 2025", result: "Won", profit: 320 },
      { event: "Solana TVL > ETH", outcome: "No", result: "Won", profit: 280 },
    ]
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-5xl font-bold text-gradient-primary">
            My AI Gauntlet
          </h1>
          <p className="text-xl text-muted-foreground">
            Train, evolve, and master your personal prediction oracle
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Agent Profile - Main Card */}
          <div className="lg:col-span-2">
            <Card className="card-gradient border-primary/30 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <Sparkles className="h-12 w-12 text-primary animate-pulse-glow" />
                      <div>
                        <h2 className="text-3xl font-bold">{agentData.name}</h2>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="border-primary text-primary">
                            Level {agentData.level}
                          </Badge>
                          <Badge variant="outline" className="border-secondary text-secondary">
                            Rank #{agentData.rank}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Experience</span>
                        <span className="font-medium">{agentData.experience}/{agentData.nextLevelXP} XP</span>
                      </div>
                      <Progress value={agentData.experience} className="h-3" />
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 mb-6">
                  <Card className="bg-card/50 p-4 border-success/30">
                    <div className="flex items-center gap-3">
                      <Target className="h-8 w-8 text-success" />
                      <div>
                        <div className="text-2xl font-bold text-success">{agentData.accuracy}%</div>
                        <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-card/50 p-4 border-primary/30">
                    <div className="flex items-center gap-3">
                      <Trophy className="h-8 w-8 text-primary" />
                      <div>
                        <div className="text-2xl font-bold text-primary">{agentData.winStreak}</div>
                        <div className="text-sm text-muted-foreground">Win Streak</div>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-card/50 p-4 border-secondary/30">
                    <div className="flex items-center gap-3">
                      <Brain className="h-8 w-8 text-secondary" />
                      <div>
                        <div className="text-2xl font-bold">{agentData.totalPredictions}</div>
                        <div className="text-sm text-muted-foreground">Total Predictions</div>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-card/50 p-4 border-primary/30">
                    <div className="flex items-center gap-3">
                      <Award className="h-8 w-8 text-primary" />
                      <div>
                        <div className="text-2xl font-bold text-gradient-primary">
                          ${agentData.totalEarnings}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Earnings</div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Specializations */}
                <div className="mb-6">
                  <h3 className="mb-3 text-lg font-bold">Specializations</h3>
                  <div className="flex gap-2">
                    {agentData.specializations.map((spec) => (
                      <Badge key={spec} className="bg-secondary/20 text-secondary border-secondary/50">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button variant="hero" className="flex-1 gap-2">
                    <Zap className="h-4 w-4" />
                    Train Agent
                  </Button>
                  <Button variant="mystical" className="flex-1 gap-2">
                    <Brain className="h-4 w-4" />
                    Analyze Market
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activity Sidebar */}
          <div className="space-y-6">
            <Card className="card-gradient border-border/50 p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                <BarChart3 className="h-5 w-5 text-primary" />
                Recent Predictions
              </h3>
              <div className="space-y-3">
                {agentData.recentPredictions.map((pred, idx) => (
                  <div 
                    key={idx}
                    className="rounded-lg bg-card/50 p-3 border border-border/30"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div className="text-sm font-medium">{pred.event}</div>
                      <Badge 
                        variant="outline" 
                        className="border-success text-success text-xs"
                      >
                        {pred.result}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Predicted: <span className="text-foreground">{pred.outcome}</span>
                      </span>
                      <span className="font-bold text-success">+${pred.profit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="card-gradient border-border/50 p-6">
              <h3 className="mb-4 text-lg font-bold">Performance Insights</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Crypto Markets</span>
                    <span className="text-success font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Gaming Events</span>
                    <span className="text-success font-medium">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">DeFi Protocols</span>
                    <span className="text-success font-medium">89%</span>
                  </div>
                  <Progress value={89} className="h-2" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agent;