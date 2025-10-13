import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SentimentCardProps {
  title: string;
  value: number;
  total: number;
  icon: LucideIcon;
  color: "success" | "neutral" | "destructive";
}

const SentimentCard = ({ title, value, total, icon: Icon, color }: SentimentCardProps) => {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;

  const colorClasses = {
    success: "bg-success/10 text-success border-success/20",
    neutral: "bg-neutral/10 text-neutral-foreground border-neutral/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
  };

  const iconColorClasses = {
    success: "text-success",
    neutral: "text-neutral-foreground",
    destructive: "text-destructive",
  };

  return (
    <Card className={`${colorClasses[color]} transition-all hover:scale-105 duration-300`}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">{title}</h3>
          <Icon className={`h-6 w-6 ${iconColorClasses[color]}`} />
        </div>
        <div className="space-y-2">
          <p className="text-3xl font-bold">{percentage}%</p>
          <p className="text-sm opacity-80">{value} menções</p>
          <div className="w-full bg-background/50 rounded-full h-2 mt-3">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                color === "success"
                  ? "bg-success"
                  : color === "neutral"
                  ? "bg-neutral"
                  : "bg-destructive"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SentimentCard;
