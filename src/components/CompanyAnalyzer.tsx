'use client';

import { useState } from 'react';
import { Search, Loader2, FileText, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Interface para a RESPOSTA da nossa API FLASK
interface ResultadosApi {
  markdown: string;
  excel: string;
  png_sentimentos: string;
}

// --- 1. LISTA DE MARCAS PARA O SELETOR ---
// (Você pode adicionar/remover marcas aqui)
const brandOptions = [
  { value: 'Mitsubishi', label: 'Mitsubishi' },
  { value: 'Toyota', label: 'Toyota' },
  { value: 'Ford', label: 'Ford' },
  { value: 'Volkswagen', label: 'Volkswagen' },
  { value: 'Honda', label: 'Honda' },
  { value: 'Chevrolet', label: 'Chevrolet' },
  { value: 'Nissan', label: 'Nissan' },
];

const CompanyAnalyzer = () => {
  // --- 2. ESTADOS ATUALIZADOS ---
  const [selectedBrand, setSelectedBrand] = useState('Mitsubishi'); // Agora é um seletor
  const [foco, setFoco] = useState('geral'); // Agora é um input
  
  const [isLoading, setIsLoading] = useState(false);
  const [resultados, setResultados] = useState<ResultadosApi | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    // Validação (agora checa o 'foco' também)
    if (!selectedBrand) {
      toast({ title: 'Marca necessária', description: 'Por favor, selecione uma marca.' });
      return;
    }
    if (!foco.trim()) {
      toast({ title: 'Foco necessário', description: 'Por favor, digite um foco para a análise.' });
      return;
    }

    setIsLoading(true);
    setResultados(null);

    const apiKey = "n27T4fy)lX*rpqrO2P4xl|gHRvr";

    if (!apiKey) {
      toast({
        title: 'Erro de Configuração',
        description: 'NEXT_PUBLIC_API_KEY não encontrada no .env.local',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    try {
      // 3. CHAMA A API FLASK COM OS DADOS CORRETOS
      const response = await fetch('http://127.0.0.1:5000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          nome_da_marca: selectedBrand, // Do seletor
          foco: foco.trim(),            // Do input de texto
        }),
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        setResultados(data.relatorios);
        toast({
          title: 'Análise concluída!',
          description: `Análise de ${selectedBrand} realizada com sucesso.`,
        });
      } else {
        throw new Error(data.message || 'Erro ao analisar empresa');
      }
    } catch (error: any) {
      toast({
        title: 'Erro na análise',
        description:
          error.message ||
          'Não foi possível conectar à API. O servidor Flask está rodando?',
        variant: 'destructive',
      });
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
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
        {/* --- 4. LAYOUT ATUALIZADO: [SELECT (Marca)] [INPUT (Foco)] [BUTTON] --- */}
        <div className="flex flex-col sm:flex-row gap-4">
          
          {/* --- SELETOR DE MARCA (À ESQUERDA) --- */}
          <Select
            value={selectedBrand}
            onValueChange={setSelectedBrand}
            disabled={isLoading}
          >
            <SelectTrigger className="h-12 text-lg sm:w-[240px]">
              <SelectValue placeholder="Selecione a Marca..." />
            </SelectTrigger>
            <SelectContent>
              {brandOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-md"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* --- INPUT DE FOCO/BUSCA (MEIO) --- */}
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Digite o foco da análise (ex: 'produto', 'geral', 'preço')..."
              value={foco}
              onChange={(e) => setFoco(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="h-12 text-lg"
            />
          </div>

          {/* --- BOTÃO (DIREITA) --- */}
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
          <p className="text-lg font-medium text-foreground">Analisando {selectedBrand}...</p>
          <p className="text-muted-foreground mt-2">
            Isso pode levar até 1 minuto. Buscando dados, gerando IA...
          </p>
        </div>
      )}

      {/* SEÇÃO DE RESULTADOS (sem alteração) */}
      {!isLoading && resultados && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Card className="border-border bg-gradient-to-br from-card to-card/50">
            <CardHeader>
              <CardTitle className="text-2xl">Gráfico de Sentimentos</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center p-6">
              <img
                src={resultados.png_sentimentos}
                alt={`Gráfico de sentimentos para ${selectedBrand}`}
                className="rounded-lg border border-border max-w-full h-auto"
                style={{ maxWidth: '600px' }}
              />
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-2xl">Relatórios Gerados</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button asChild size="lg" className="h-12">
                <a href={resultados.markdown} download>
                  <FileText className="mr-2 h-5 w-5" />
                  Baixar Relatório (.md)
                </a>
              </Button>

              <Button asChild size="lg" variant="secondary" className="h-12">
                <a href={resultados.excel} download>
                  <FileSpreadsheet className="mr-2 h-5 w-5" />
                  Baixar Planilha (.xlsx)
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CompanyAnalyzer;