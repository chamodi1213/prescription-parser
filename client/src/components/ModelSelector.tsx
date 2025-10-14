import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Brain, FileText } from 'lucide-react';

interface ModelSelectorProps {
  selectedModels: {
    llm: boolean;
    trocr: boolean;
  };
  onModelChange: (model: 'llm' | 'trocr', checked: boolean) => void;
}

export default function ModelSelector({ selectedModels, onModelChange }: ModelSelectorProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Select Analysis Model</h2>
      <p className="text-sm text-muted-foreground mb-4">Choose one or both AI models to analyze your prescription</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => onModelChange('llm', !selectedModels.llm)}
          className={`
            border-2 rounded-lg p-4 cursor-pointer transition-all hover-elevate
            ${selectedModels.llm 
              ? 'border-primary bg-primary/5' 
              : 'border-border'
            }
          `}
          data-testid="card-model-llm"
        >
          <div className="flex items-start gap-3">
            <Checkbox
              checked={selectedModels.llm}
              onCheckedChange={(checked) => onModelChange('llm', checked as boolean)}
              data-testid="checkbox-llm"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="h-5 w-5 text-primary" />
                <h3 className="font-medium">LLM Model</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Advanced language model for comprehensive prescription analysis and context understanding
              </p>
            </div>
          </div>
        </div>

        <div
          onClick={() => onModelChange('trocr', !selectedModels.trocr)}
          className={`
            border-2 rounded-lg p-4 cursor-pointer transition-all hover-elevate
            ${selectedModels.trocr 
              ? 'border-primary bg-primary/5' 
              : 'border-border'
            }
          `}
          data-testid="card-model-trocr"
        >
          <div className="flex items-start gap-3">
            <Checkbox
              checked={selectedModels.trocr}
              onCheckedChange={(checked) => onModelChange('trocr', checked as boolean)}
              data-testid="checkbox-trocr"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="font-medium">TrOCR Model</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Specialized optical character recognition for accurate text extraction from prescriptions
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
