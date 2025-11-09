import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    
    // Simulate wallet connection
    setTimeout(() => {
      toast({
        title: "Wallet Connected!",
        description: "Your AI Gauntlet is ready to be summoned.",
      });
      setIsConnecting(false);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="card-gradient border-primary/30 p-12 w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="relative text-center">
          <Sparkles className="mx-auto mb-6 h-20 w-20 text-primary animate-pulse-glow" />
          
          <h1 className="mb-4 text-4xl font-bold text-gradient-primary">
            Enter the Gauntlet
          </h1>
          
          <p className="mb-8 text-muted-foreground">
            Connect your wallet to summon your personal AI oracle and begin your journey
            into mystical prediction markets.
          </p>

          <div className="space-y-4">
            <Button 
              variant="hero" 
              size="xl" 
              className="w-full gap-3"
              onClick={handleConnectWallet}
              disabled={isConnecting}
            >
              <Wallet className="h-5 w-5" />
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </Button>
            
            <p className="text-xs text-muted-foreground">
              Supports Phantom, Backpack, and other Solana wallets
            </p>
          </div>

          <div className="mt-8 space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">What happens next?</p>
            <ul className="space-y-1 text-left">
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-0.5" />
                <span>Create your unique AI Gauntlet</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-0.5" />
                <span>Customize specializations</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-0.5" />
                <span>Start making predictions</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Auth;