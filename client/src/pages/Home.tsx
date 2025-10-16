import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, FileSearch } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import ModelSelector from "@/components/ModelSelector";
import ResultsDisplay from "@/components/ResultsDisplay";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedModels, setSelectedModels] = useState({
    llm: false,
    trocr: false,
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleModelChange = (model: "llm" | "trocr", checked: boolean) => {
    setSelectedModels((prev) => ({
      ...prev,
      [model]: checked,
    }));
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload a prescription image first",
        variant: "destructive",
      });
      return;
    }

    if (!selectedModels.llm && !selectedModels.trocr) {
      toast({
        title: "No model selected",
        description: "Please select at least one analysis model",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedImage);
      formData.append("models", JSON.stringify(selectedModels));

      let data: any = null;

      if (selectedModels.llm) {
        const response = await fetch(
          "http://localhost:8000/identify_medicine",
          {
            method: "POST",
            body: formData,
          }
        );
        if (!response.ok) {
          throw new Error("LLM analysis failed");
        }
        data = await response.json();
      } else if (selectedModels.trocr) {
        // Dummy endpoint for TROCR-only flow
        const response = await fetch("http://localhost:8000/trocr", {
          method: "POST",
          body: formData,
        });
        if (!response.ok) {
          throw new Error("TROCR analysis failed");
        }
        data = await response.json();
      }

      if (data) {
        setResult(data);
      }

      toast({
        title: "Analysis complete",
        description: "Prescription has been successfully analyzed",
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Failed to analyze prescription. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileSearch className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Prescription Analysis</h1>
              <p className="text-sm text-muted-foreground">
                AI-powered medical prescription analyzer
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <ImageUpload
          onImageSelect={setSelectedImage}
          selectedImage={selectedImage}
        />

        <ModelSelector
          selectedModels={selectedModels}
          onModelChange={handleModelChange}
        />

        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleAnalyze}
            disabled={isAnalyzing || !selectedImage}
            className="w-full md:w-auto px-8"
            data-testid="button-analyze"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing prescription...
              </>
            ) : (
              <>
                <FileSearch className="h-4 w-4 mr-2" />
                Analyze Prescription
              </>
            )}
          </Button>
        </div>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ResultsDisplay result={result} />
          </div>
        )}
      </main>
    </div>
  );
}
