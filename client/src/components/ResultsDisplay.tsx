import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Pill, Clock, Activity, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface AnalysisResult {
  medicine: string;
  dosage: string;
  frequency: string;
  rxnorm_valid: boolean;
  dosage_valid: boolean;
  llm_confidence: number;
  final_accuracy: number;
}

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const getConfidenceColor = (value: number) => {
    if (value >= 90) return 'text-chart-2';
    if (value >= 70) return 'text-chart-4';
    return 'text-chart-3';
  };

  const getConfidenceBgColor = (value: number) => {
    if (value >= 90) return 'bg-chart-2';
    if (value >= 70) return 'bg-chart-4';
    return 'bg-chart-3';
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-primary" data-testid="text-medicine-name">
          {result.medicine}
        </h2>
        <Badge variant="outline" className="text-sm">
          Analysis Complete
        </Badge>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Pill className="h-4 w-4" />
              <span>Dosage</span>
            </div>
            <p className="text-lg font-medium" data-testid="text-dosage">{result.dosage}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Frequency</span>
            </div>
            <p className="text-lg font-medium" data-testid="text-frequency">{result.frequency}</p>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div>
          <h3 className="text-sm font-medium mb-3">Validation Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
                result.rxnorm_valid ? 'bg-chart-2/10 text-chart-2' : 'bg-chart-3/10 text-chart-3'
              }`}>
                {result.rxnorm_valid ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                <span className="text-sm font-medium">RxNorm</span>
              </div>
              <span className="text-sm text-muted-foreground" data-testid="text-rxnorm-status">
                {result.rxnorm_valid ? 'Valid' : 'Invalid'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
                result.dosage_valid ? 'bg-chart-2/10 text-chart-2' : 'bg-chart-3/10 text-chart-3'
              }`}>
                {result.dosage_valid ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                <span className="text-sm font-medium">Dosage</span>
              </div>
              <span className="text-sm text-muted-foreground" data-testid="text-dosage-status">
                {result.dosage_valid ? 'Valid' : 'Invalid'}
              </span>
            </div>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-4">
          <h3 className="text-sm font-medium">Confidence Metrics</h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">LLM Confidence</span>
                </div>
                <span className={`text-sm font-mono font-medium ${getConfidenceColor(result.llm_confidence)}`} data-testid="text-llm-confidence">
                  {result.llm_confidence.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`absolute inset-y-0 left-0 ${getConfidenceBgColor(result.llm_confidence)} transition-all`}
                  style={{ width: `${result.llm_confidence}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Final Accuracy</span>
                </div>
                <span className={`text-sm font-mono font-medium ${getConfidenceColor(result.final_accuracy)}`} data-testid="text-final-accuracy">
                  {result.final_accuracy.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`absolute inset-y-0 left-0 ${getConfidenceBgColor(result.final_accuracy)} transition-all`}
                  style={{ width: `${result.final_accuracy}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
