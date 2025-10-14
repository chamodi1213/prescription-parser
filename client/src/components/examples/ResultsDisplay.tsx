import ResultsDisplay from '../ResultsDisplay';

export default function ResultsDisplayExample() {
  const mockResult = {
    medicine: 'Amoxicillin',
    dosage: '625 mg',
    frequency: 'Three times daily',
    rxnorm_valid: true,
    dosage_valid: false,
    llm_confidence: 90.0,
    final_accuracy: 93.0
  };

  return <ResultsDisplay result={mockResult} />;
}
