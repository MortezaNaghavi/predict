import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Sparkles, TrendingUp, Trophy, User } from "lucide-react";

export const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary animate-pulse-glow" />
            <span className="text-xl font-bold text-gradient-primary">
              Alchemist's Gauntlet
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/marketplace">
              <Button
                variant={isActive("/marketplace") ? "default" : "ghost"}
                className="gap-2"
              >
                <TrendingUp className="h-4 w-4" />
                Marketplace
              </Button>
            </Link>
            <Link to="/agent">
              <Button
                variant={isActive("/agent") ? "default" : "ghost"}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                My Gauntlet
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button
                variant={isActive("/leaderboard") ? "default" : "ghost"}
                className="gap-2"
              >
                <Trophy className="h-4 w-4" />
                Leaderboard
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="hero" size="sm" className="gap-2">
                <User className="h-4 w-4" />
                Connect Wallet
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};