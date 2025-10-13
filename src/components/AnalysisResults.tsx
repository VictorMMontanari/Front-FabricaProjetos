import { ThumbsUp, ThumbsDown, Minus, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SentimentCard from "./SentimentCard";
import MentionsChart from "./MentionsChart";

interface AnalysisResultsProps {
  data: {
    summary: string;
    sentiments: {
      positive: number;
      neutral: number;
      negative: number;
    };
    mentions: {
      instagram: number;
      google: number;
      facebook: number;
      twitter: number;
    };
  };
  companyName: string;
}

const AnalysisResults = ({ data, companyName }: AnalysisResultsProps) => {
  const totalSentiments =
    data.sentiments.positive + data.sentiments.neutral + data.sentiments.negative;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="border-border bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Resumo da Análise - {companyName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{data.summary}</p>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-bold mb-6">Análise de Sentimentos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <SentimentCard
            title="Positivo"
            value={data.sentiments.positive}
            total={totalSentiments}
            icon={ThumbsUp}
            color="success"
          />
          <SentimentCard
            title="Neutro"
            value={data.sentiments.neutral}
            total={totalSentiments}
            icon={Minus}
            color="neutral"
          />
          <SentimentCard
            title="Negativo"
            value={data.sentiments.negative}
            total={totalSentiments}
            icon={ThumbsDown}
            color="destructive"
          />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Menções por Plataforma</h2>
        <MentionsChart data={data.mentions} />
      </div>
    </div>
  );
};

export default AnalysisResults;
