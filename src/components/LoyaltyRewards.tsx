import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gift, Trophy, Star, Calendar } from "lucide-react";

const LoyaltyRewards = () => {
  // Mock data for demonstration
  const userPoints = 450;
  const nextTierPoints = 1000;
  const progress = (userPoints / nextTierPoints) * 100;
  
  const tiers = [
    { name: "Seedling", minPoints: 0, maxPoints: 499, discount: "5%", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200" },
    { name: "Sprout", minPoints: 500, maxPoints: 999, discount: "10%", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200" },
    { name: "Plant", minPoints: 1000, maxPoints: 1999, discount: "15%", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200" },
    { name: "Tree", minPoints: 2000, maxPoints: Infinity, discount: "20%", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200" }
  ];
  
  const currentTier = tiers.find(tier => userPoints >= tier.minPoints && userPoints <= tier.maxPoints) || tiers[0];
  const nextTier = tiers.find(tier => tier.minPoints > userPoints);
  
  const rewards = [
    { id: 1, name: "Free Delivery", points: 200, claimed: false },
    { id: 2, name: "10% Off Order", points: 500, claimed: true },
    { id: 3, name: "Free Microgreens Pack", points: 1000, claimed: false },
    { id: 4, name: "Priority Delivery", points: 1500, claimed: false }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2">Loyalty Rewards</h3>
        <p className="text-muted-foreground">Earn points for every purchase and unlock exclusive benefits</p>
      </div>
      
      {/* Points Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Your Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="text-3xl font-bold">{userPoints}</div>
              <p className="text-muted-foreground">Points Balance</p>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between mb-2">
                <span className="text-sm">Progress to {nextTier?.name}</span>
                <span className="text-sm">{userPoints}/{nextTier?.minPoints} pts</span>
              </div>
              <Progress value={progress} className="mb-2" />
              <p className="text-sm text-muted-foreground">
                Earn {nextTier ? nextTier.minPoints - userPoints : 0} more points to reach {nextTier?.name}
              </p>
            </div>
            
            <div className="flex-1">
              <Badge className={currentTier.color}>
                {currentTier.name} Tier
              </Badge>
              <p className="text-sm mt-2">Current Discount: {currentTier.discount} off</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Available Rewards */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5" />
            Available Rewards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward) => (
              <div 
                key={reward.id} 
                className={`border rounded-lg p-4 flex justify-between items-center ${
                  reward.claimed ? "opacity-50" : ""
                }`}
              >
                <div>
                  <h4 className="font-medium">{reward.name}</h4>
                  <p className="text-sm text-muted-foreground">{reward.points} points</p>
                </div>
                <Button 
                  variant={reward.claimed ? "outline" : "default"} 
                  size="sm"
                  disabled={reward.claimed || userPoints < reward.points}
                >
                  {reward.claimed ? "Claimed" : "Claim"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            How It Works
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-medium mb-1">Earn Points</h4>
              <p className="text-sm text-muted-foreground">1 point for every ₹10 spent</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-medium mb-1">Unlock Tiers</h4>
              <p className="text-sm text-muted-foreground">Higher tiers = better discounts</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">3</span>
              </div>
              <h4 className="font-medium mb-1">Redeem Rewards</h4>
              <p className="text-sm text-muted-foreground">Claim freebies and discounts</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Expiration Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 dark:bg-blue-900/20 dark:border-blue-800">
        <Calendar className="w-5 h-5 text-blue-500 mt-0.5 dark:text-blue-400" />
        <div>
          <h4 className="font-medium text-blue-800 dark:text-blue-200">Points Expiration</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Your points will expire 12 months after earning. Last activity: 15 days ago
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyRewards;