import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Star, Calendar, Award, Zap, Target } from "lucide-react";

interface BadgesSectionProps {
  eventsCreated: number;
  eventsRegistered: number;
}

interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  earned: boolean;
  color: string;
}

const BadgesSection = ({ eventsCreated, eventsRegistered }: BadgesSectionProps) => {
  const badges: BadgeDef[] = [
    {
      id: "first-event",
      name: "First Event",
      description: "Registered for your first event",
      icon: <Star className="w-5 h-5" />,
      earned: eventsRegistered >= 1,
      color: "from-amber-400 to-orange-500",
    },
    {
      id: "explorer",
      name: "Explorer",
      description: "Registered for 3 events",
      icon: <Target className="w-5 h-5" />,
      earned: eventsRegistered >= 3,
      color: "from-sky-400 to-blue-500",
    },
    {
      id: "five-events",
      name: "Event Enthusiast",
      description: "Registered for 5 events",
      icon: <Trophy className="w-5 h-5" />,
      earned: eventsRegistered >= 5,
      color: "from-emerald-400 to-teal-500",
    },
    {
      id: "organizer",
      name: "Event Organizer",
      description: "Created your first event",
      icon: <Calendar className="w-5 h-5" />,
      earned: eventsCreated >= 1,
      color: "from-violet-400 to-purple-500",
    },
    {
      id: "prolific",
      name: "Prolific Creator",
      description: "Created 5 events",
      icon: <Award className="w-5 h-5" />,
      earned: eventsCreated >= 5,
      color: "from-rose-400 to-pink-500",
    },
    {
      id: "poweruser",
      name: "Power User",
      description: "10 total activities",
      icon: <Zap className="w-5 h-5" />,
      earned: eventsCreated + eventsRegistered >= 10,
      color: "from-yellow-400 to-amber-500",
    },
  ];

  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Achievements
          <span className="text-sm font-normal text-muted-foreground ml-auto">{earnedCount}/{badges.length} earned</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`relative flex flex-col items-center text-center p-4 rounded-xl border transition-all ${
                badge.earned
                  ? "border-primary/20 bg-primary/5"
                  : "border-border bg-muted/30 opacity-50 grayscale"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white mb-2 ${
                  badge.earned ? `bg-gradient-to-br ${badge.color}` : "bg-muted-foreground/30"
                }`}
              >
                {badge.icon}
              </div>
              <div className="text-sm font-semibold text-foreground">{badge.name}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{badge.description}</div>
              {badge.earned && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default BadgesSection;
