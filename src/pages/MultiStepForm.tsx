import React, { useState, useEffect } from 'react';
import Header from '../components/Header/Header';
import Stepper from '../components/Stepper/Stepper';
import Step1 from '../components/Step1/Step1';
import Step2 from '../components/Step2/Step2';
import Step3 from '../components/Step3/Step3';
import NavigationButtons from '../components/NavigationButtons/NavigationButtons';
import SuccessPage from '../components/SuccessPage/SuccessPage';
import type { FormData } from './../types/types';
import { validateStep1, validateStep2, validateStep3 } from '../utils/validation';

const MultiStepForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const [formData, setFormData] = useState<FormData>({
    step1: { name: '', email: '', gender: '' },
    step2: { country: '', contactMethod: '', age: '' },
    step3: { address: '', state: '', deliveryType: '' }
  });

  const getValidationErrors = (): string[] => {
    if (currentStep === 1) return validateStep1(formData.step1);
    if (currentStep === 2) return validateStep2(formData.step2);
    if (currentStep === 3) return validateStep3(formData.step3);
    return [];
  };

  const getFieldError = (fieldName: string): string | undefined => {
    if (!touched[fieldName]) return undefined;
    return errors.find(error => 
      error.toLowerCase().includes(fieldName.toLowerCase()) ||
      (fieldName === 'name' && error.includes('Full Name')) ||
      (fieldName === 'email' && error.includes('Email')) ||
      (fieldName === 'gender' && error.includes('Gender')) ||
      (fieldName === 'country' && error.includes('Country')) ||
      (fieldName === 'contactMethod' && error.includes('contact method')) ||
      (fieldName === 'age' && error.includes('Age')) ||
      (fieldName === 'address' && error.includes('Address')) ||
      (fieldName === 'state' && error.includes('State')) ||
      (fieldName === 'deliveryType' && error.includes('Delivery'))
    );
  };

  const markFieldAsTouched = (fieldName: string) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
  };

  useEffect(() => {
    const currentErrors = getValidationErrors();
    setErrors(currentErrors);
  }, [formData, currentStep]);

  const goNext = () => {
    const currentErrors = getValidationErrors();
    if (currentErrors.length > 0) {
      const stepFields = currentStep === 1 ? ['name', 'email', 'gender'] :
                        currentStep === 2 ? ['country', 'contactMethod', 'age'] :
                        ['address', 'state', 'deliveryType'];
      
      const newTouched = { ...touched };
      stepFields.forEach(field => {
        newTouched[field] = true;
      });
      setTouched(newTouched);
      return;
    }
    if (currentStep < 3) {
      setCompletedSteps((prev) => [...prev, currentStep]);
      setCurrentStep(currentStep + 1);
      setTouched({});
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setTouched({});
    }
  };

  const handleSubmit = () => {
    const currentErrors = getValidationErrors();
    if (currentErrors.length > 0) {
      const stepFields = ['address', 'state', 'deliveryType'];
      const newTouched = { ...touched };
      stepFields.forEach(field => {
        newTouched[field] = true;
      });
      setTouched(newTouched);
      return;
    }
    setCompletedSteps([1, 2, 3]);
    setIsSubmitted(true);
  };

  return (
    <div>
      <Header />
      <Stepper currentStep={currentStep} completedSteps={completedSteps} />

      {!isSubmitted ? (
        <div className="form-container">
          {currentStep === 1 && (
            <Step1 
              formData={formData} 
              setFormData={setFormData}
              getFieldError={getFieldError}
              markFieldAsTouched={markFieldAsTouched}
            />
          )}
          {currentStep === 2 && (
            <Step2 
              formData={formData} 
              setFormData={setFormData}
              getFieldError={getFieldError}
              markFieldAsTouched={markFieldAsTouched}
            />
          )}
          {currentStep === 3 && (
            <Step3 
              formData={formData} 
              setFormData={setFormData}
              getFieldError={getFieldError}
              markFieldAsTouched={markFieldAsTouched}
            />
          )}

          <NavigationButtons
            currentStep={currentStep}
            goNext={goNext}
            goBack={goBack}
            handleSubmit={handleSubmit}
            isNextDisabled={getValidationErrors().length > 0}
          />
        </div>
      ) : (
        <SuccessPage formData={formData} />
      )}
    </div>
  );
};

export default MultiStepForm;