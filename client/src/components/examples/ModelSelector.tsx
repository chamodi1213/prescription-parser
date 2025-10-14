import { useState } from 'react';
import ModelSelector from '../ModelSelector';

export default function ModelSelectorExample() {
  const [selectedModels, setSelectedModels] = useState({
    llm: true,
    trocr: false
  });

  const handleModelChange = (model: 'llm' | 'trocr', checked: boolean) => {
    setSelectedModels(prev => ({
      ...prev,
      [model]: checked
    }));
  };

  return (
    <ModelSelector 
      selectedModels={selectedModels}
      onModelChange={handleModelChange}
    />
  );
}
