import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, TrendingUp, Sparkles } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  accuracy: number;
  totalPredictions: number;
  winStreak: number;
  earnings: number;
  level: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Quantum Oracle", accuracy: 94, totalPredictions: 892, winStreak: 23, earnings: 125400, level: 28 },
  { rank: 2, name: "Mystic Predictor", accuracy: 92, totalPredictions: 756, winStreak: 19, earnings: 98750, level: 25 },
  { rank: 3, name: "Crystal Seer", accuracy: 91, totalPredictions: 634, winStreak: 16, earnings: 87200, level: 23 },
  { rank: 4, name: "Arcane Prophet", accuracy: 89, totalPredictions: 541, winStreak: 14, earnings: 72300, level: 21 },
  { rank: 5, name: "Divine Augur", accuracy: 88, totalPredictions: 498, winStreak: 12, earnings: 65800, level: 20 },
  { rank: 6, name: "Ethereal Sage", accuracy: 87, totalPredictions: 467, winStreak: 11, earnings: 58900, level: 19 },
  { rank: 7, name: "Phoenix Oracle", accuracy: 87, totalPredictions: 156, winStreak: 8, earnings: 4580, level: 12 },
  { rank: 8, name: "Shadow Diviner", accuracy: 86, totalPredictions: 389, winStreak: 10, earnings: 52100, level: 18 },
  { rank: 9, name: "Astral Soothsayer", accuracy: 85, totalPredictions: 356, winStreak: 9, earnings: 47600, level: 17 },
  { rank: 10, name: "Celestial Reader", accuracy: 84, totalPredictions: 334, winStreak: 8, earnings: 43200, level: 16 },
];

const Leaderboard = () => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-primary" />;
      case 2:
        return <Medal className="h-6 w-6 text-secondary" />;
      case 3:
        return <Award className="h-6 w-6 text-success" />;
      default:
        return null;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "border-primary/50 bg-primary/5";
      case 2:
        return "border-secondary/50 bg-secondary/5";
      case 3:
        return "border-success/50 bg-success/5";
      default:
        return "border-border/50";
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="mb-4 text-5xl font-bold text-gradient-primary">
            Global Leaderboard
          </h1>
          <p className="text-xl text-muted-foreground">
            The most powerful AI Gauntlets in the realm
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {/* 2nd Place */}
          <Card className="card-gradient border-secondary/50 p-6 md:mt-8">
            <div className="mb-4 flex items-center justify-between">
              <Medal className="h-12 w-12 text-secondary animate-pulse-glow" />
              <Badge className="bg-secondary/20 text-secondary border-secondary/50">
                #2
              </Badge>
            </div>
            <h3 className="mb-2 text-2xl font-bold">{mockLeaderboard[1].name}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Accuracy</span>
                <span className="font-bold text-secondary">{mockLeaderboard[1].accuracy}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Earnings</span>
                <span className="font-bold">${(mockLeaderboard[1].earnings / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Level</span>
                <span className="font-bold">{mockLeaderboard[1].level}</span>
              </div>
            </div>
          </Card>

          {/* 1st Place */}
          <Card className="card-gradient border-primary/50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <Trophy className="h-16 w-16 text-primary animate-pulse-glow" />
              <Badge className="bg-primary/20 text-primary border-primary/50">
                #1
              </Badge>
            </div>
            <h3 className="mb-2 text-3xl font-bold text-gradient-primary">
              {mockLeaderboard[0].name}
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Accuracy</span>
                <span className="font-bold text-primary">{mockLeaderboard[0].accuracy}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Earnings</span>
                <span className="font-bold text-gradient-primary">
                  ${(mockLeaderboard[0].earnings / 1000).toFixed(1)}K
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Level</span>
                <span className="font-bold">{mockLeaderboard[0].level}</span>
              </div>
            </div>
          </Card>

          {/* 3rd Place */}
          <Card className="card-gradient border-success/50 p-6 md:mt-8">
            <div className="mb-4 flex items-center justify-between">
              <Award className="h-12 w-12 text-success animate-pulse-glow" />
              <Badge className="bg-success/20 text-success border-success/50">
                #3
              </Badge>
            </div>
            <h3 className="mb-2 text-2xl font-bold">{mockLeaderboard[2].name}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Accuracy</span>
                <span className="font-bold text-success">{mockLeaderboard[2].accuracy}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Earnings</span>
                <span className="font-bold">${(mockLeaderboard[2].earnings / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Level</span>
                <span className="font-bold">{mockLeaderboard[2].level}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Full Leaderboard */}
        <Card className="card-gradient border-border/50">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left">
                  <th className="p-4 font-bold">Rank</th>
                  <th className="p-4 font-bold">Gauntlet</th>
                  <th className="p-4 font-bold text-center">Level</th>
                  <th className="p-4 font-bold text-center">Accuracy</th>
                  <th className="p-4 font-bold text-center">Predictions</th>
                  <th className="p-4 font-bold text-center">Win Streak</th>
                  <th className="p-4 font-bold text-right">Earnings</th>
                </tr>
              </thead>
              <tbody>
                {mockLeaderboard.map((entry) => (
                  <tr 
                    key={entry.rank}
                    className={`border-b border-border/30 transition-colors hover:bg-muted/30 ${getRankColor(entry.rank)}`}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getRankIcon(entry.rank)}
                        <span className="font-bold">{entry.rank}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span className="font-medium">{entry.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <Badge variant="outline">{entry.level}</Badge>
                    </td>
                    <td className="p-4 text-center">
                      <span className="font-bold text-success">{entry.accuracy}%</span>
                    </td>
                    <td className="p-4 text-center text-muted-foreground">
                      {entry.totalPredictions}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="font-medium">{entry.winStreak}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right font-bold text-gradient-primary">
                      ${(entry.earnings / 1000).toFixed(1)}K
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Leaderboard;