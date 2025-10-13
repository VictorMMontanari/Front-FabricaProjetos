import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MentionsChartProps {
  data: {
    instagram: number;
    google: number;
    facebook: number;
    twitter: number;
  };
}

const MentionsChart = ({ data }: MentionsChartProps) => {
  const platforms = [
    { name: "Instagram", value: data.instagram, color: "bg-gradient-to-r from-purple-500 to-pink-500" },
    { name: "Google", value: data.google, color: "bg-gradient-to-r from-blue-500 to-green-500" },
    { name: "Facebook", value: data.facebook, color: "bg-gradient-to-r from-blue-600 to-blue-400" },
    { name: "Twitter", value: data.twitter, color: "bg-gradient-to-r from-sky-500 to-blue-500" },
  ];

  const maxValue = Math.max(...platforms.map((p) => p.value));

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-xl">Distribuição de Menções</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {platforms.map((platform) => {
          const percentage = maxValue > 0 ? (platform.value / maxValue) * 100 : 0;
          return (
            <div key={platform.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-foreground">{platform.name}</span>
                <span className="text-muted-foreground font-semibold">
                  {platform.value} menções
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 ${platform.color} transition-all duration-700 ease-out rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default MentionsChart;
