import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import AnalysisResults from "./AnalysisResults";

interface AnalysisData {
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
}

const CompanyAnalyzer = () => {
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!companyName.trim()) {
      toast({
        title: "Nome da empresa necessário",
        description: "Por favor, digite o nome de uma empresa para analisar.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysisData(null);

    try {
      const response = await fetch("/api/analisar_empresa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ companyName: companyName.trim() }),
      });

      if (!response.ok) {
        throw new Error("Erro ao analisar empresa");
      }

      const data = await response.json();
      setAnalysisData(data);
      
      toast({
        title: "Análise concluída!",
        description: `Análise de ${companyName} realizada com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro na análise",
        description: "Não foi possível analisar a empresa. Tente novamente.",
        variant: "destructive",
      });
      console.error("Erro:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleAnalyze();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
          Análise de Reputação
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Descubra o que estão dizendo sobre sua empresa nas redes sociais
        </p>
      </div>

      <div className="bg-card rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-border">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Digite o nome da empresa..."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="h-12 text-lg"
            />
          </div>
          <Button
            onClick={handleAnalyze}
            disabled={isLoading}
            size="lg"
            className="h-12 px-8 bg-primary hover:bg-primary/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analisando...
              </>
            ) : (
              <>
                <Search className="mr-2 h-5 w-5" />
                Analisar
              </>
            )}
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-12">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg font-medium text-foreground">Analisando empresa...</p>
          <p className="text-muted-foreground mt-2">
            Buscando dados nas redes sociais e plataformas de avaliação
          </p>
        </div>
      )}

      {!isLoading && analysisData && (
        <AnalysisResults data={analysisData} companyName={companyName} />
      )}
    </div>
  );
};

export default CompanyAnalyzer;
