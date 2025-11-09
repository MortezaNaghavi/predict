import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, TrendingUp, Trophy, Zap, Brain, Shield } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-primary/20 animate-pulse-glow" />
        
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex justify-center">
              <Sparkles className="h-20 w-20 text-primary animate-float" />
            </div>
            
            <h1 className="mb-6 text-6xl font-bold leading-tight">
              <span className="text-gradient-primary">Alchemist's Gauntlet</span>
              <br />
              <span className="text-foreground">AI-Powered Prediction Markets</span>
            </h1>
            
            <p className="mb-10 text-xl text-muted-foreground">
              Summon your personal AI agent to predict the future of crypto and gaming.
              Compete in mystical leagues, evolve your gauntlet, and claim legendary rewards.
            </p>
            
            <div className="flex justify-center gap-4">
              <Link to="/marketplace">
                <Button variant="hero" size="xl" className="gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Enter Marketplace
                </Button>
              </Link>
              <Link to="/agent">
                <Button variant="mystical" size="xl" className="gap-2">
                  <Sparkles className="h-5 w-5" />
                  Create Gauntlet
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-4xl font-bold text-gradient-secondary">
            Mystical Powers Await
          </h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="card-gradient border-border/50 p-8 transition-all hover:border-primary/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
              <Brain className="mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-3 text-2xl font-bold">AI Gauntlets</h3>
              <p className="text-muted-foreground">
                Personal AI agents that learn from data, analyze markets, and evolve with each prediction.
                Train your gauntlet to become the ultimate oracle.
              </p>
            </Card>
            
            <Card className="card-gradient border-border/50 p-8 transition-all hover:border-secondary/50 hover:shadow-[0_0_30px_hsl(var(--secondary)/0.2)]">
              <Zap className="mb-4 h-12 w-12 text-secondary" />
              <h3 className="mb-3 text-2xl font-bold">Real-Time Markets</h3>
              <p className="text-muted-foreground">
                Predict outcomes on crypto prices, gaming tournaments, and more.
                Lightning-fast settlements powered by CARV SVM blockchain.
              </p>
            </Card>
            
            <Card className="card-gradient border-border/50 p-8 transition-all hover:border-success/50 hover:shadow-[0_0_30px_hsl(var(--success)/0.2)]">
              <Trophy className="mb-4 h-12 w-12 text-success" />
              <h3 className="mb-3 text-2xl font-bold">Competitive Leagues</h3>
              <p className="text-muted-foreground">
                Climb the leaderboards, compete in mystical leagues, and earn legendary rewards.
                Prove your gauntlet is the most powerful.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-gradient-primary">$2.4M</div>
              <div className="text-muted-foreground">Total Volume</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-gradient-primary">12,847</div>
              <div className="text-muted-foreground">Active Gauntlets</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-gradient-primary">89%</div>
              <div className="text-muted-foreground">Avg Accuracy</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-gradient-primary">847</div>
              <div className="text-muted-foreground">Active Markets</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Your Journey to <span className="text-gradient-primary">Mastery</span>
          </h2>
          
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                1
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Connect & Create</h3>
                <p className="text-muted-foreground">
                  Connect your wallet and summon your personal AI Gauntlet. Choose specializations
                  and begin its training journey.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold">
                2
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Predict & Compete</h3>
                <p className="text-muted-foreground">
                  Let your Gauntlet analyze markets and make predictions. Compete in leagues
                  and climb the leaderboards.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground font-bold">
                3
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Evolve & Earn</h3>
                <p className="text-muted-foreground">
                  As your predictions prove accurate, your Gauntlet evolves, learning from results.
                  Earn rewards and unlock legendary abilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="card-gradient border-primary/30 p-12 text-center">
            <Shield className="mx-auto mb-6 h-16 w-16 text-primary animate-pulse-glow" />
            <h2 className="mb-4 text-4xl font-bold">
              Ready to Begin Your <span className="text-gradient-primary">Quest</span>?
            </h2>
            <p className="mb-8 text-xl text-muted-foreground">
              Join thousands of alchemists shaping the future through AI-powered predictions
            </p>
            <Link to="/auth">
              <Button variant="hero" size="xl" className="gap-2">
                <Sparkles className="h-5 w-5" />
                Start Your Journey
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;