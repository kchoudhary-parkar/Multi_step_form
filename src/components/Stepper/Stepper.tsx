import React from 'react';
import './Stepper.css';

interface StepperProps {
  currentStep: number;
  completedSteps: number[];
}

const Stepper: React.FC<StepperProps> = ({ currentStep, completedSteps }) => {
  const steps = ['Step 1', 'Step 2', 'Step 3'];

  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = completedSteps.includes(stepNumber);
        const isDisabled = stepNumber > currentStep + 1;

        return (
          <div
            key={stepNumber}
            className={`step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isDisabled ? 'disabled' : ''}`}
          >
            {step}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;