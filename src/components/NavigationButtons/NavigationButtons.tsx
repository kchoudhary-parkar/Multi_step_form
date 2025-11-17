import React from 'react';
import './NavigationButtons.css';

interface NavigationProps {
  currentStep: number;
  goNext: () => void;
  goBack: () => void;
  handleSubmit: () => void;
  isNextDisabled?: boolean;
}

const NavigationButtons: React.FC<NavigationProps> = ({
  currentStep,
  goNext,
  goBack,
  handleSubmit,
  isNextDisabled = false
}) => {
  return (
    <div className="navigation-buttons">
      {currentStep > 1 && (
        <button className="btn back" onClick={goBack}>
          Back
        </button>
      )}

      {currentStep < 3 && (
        <button
          className="btn next"
          onClick={goNext}
          disabled={isNextDisabled}
        >
          Next
        </button>
      )}

      {currentStep === 3 && (
        <button className="btn submit" onClick={handleSubmit}>
          Submit
        </button>
      )}
    </div>
  );
};

export default NavigationButtons;