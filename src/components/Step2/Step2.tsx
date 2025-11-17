import React from 'react';
import './Step2.css';
import type { FormData } from '../../types/types';

interface Step2Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  getFieldError: (fieldName: string) => string | undefined;
  markFieldAsTouched: (fieldName: string) => void;
}

const Step2: React.FC<Step2Props> = ({ formData, setFormData, getFieldError, markFieldAsTouched }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,step2: {...prev.step2,[name]: value}
    }));
  };

  const handleBlur = (fieldName: string) => {
    markFieldAsTouched(fieldName);
  };

  return (
    <div className="step-container">
      <div className="step-header">
        <h2>Preferences & Details</h2>
        <p>Tell us about your preferences and details</p>
      </div>

      <div className="form-group">
        <label className="form-label">Country *</label>
        <select 
          name="country" 
          value={formData.step2.country} 
          onChange={handleChange}
          onBlur={() => handleBlur('country')}
          className={`form-select ${getFieldError('country') ? 'error' : ''}`}
        >
          <option value="">Select your country</option>
          <option value="India">India</option>
          <option value="USA">United States</option>
          <option value="UK">United Kingdom</option>
          <option value="Canada">Canada</option>
          <option value="Australia">Australia</option>
        </select>
        {getFieldError('country') && (
          <div className="error-message">{getFieldError('country')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Preferred Contact Method *</label>
        <div className="radio-group">
          {['Email', 'Phone', 'SMS'].map((option) => (
            <label key={option} className="radio-option">
              <input
                type="radio"
                name="contactMethod"
                value={option}
                checked={formData.step2.contactMethod === option}
                onChange={(e) => {
                  handleChange(e);
                  markFieldAsTouched('contactMethod');
                }}
                className="radio-input"
              />
              <span className="radio-label">{option}</span>
            </label>
          ))}
        </div>
        {getFieldError('contactMethod') && (
          <div className="error-message">{getFieldError('contactMethod')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Age *</label>
        <input
          type="number"
          name="age"
          value={formData.step2.age}
          onChange={handleChange}
          onBlur={() => handleBlur('age')}
          placeholder="Enter your age"
          min="18"
          max="70"
          className={`form-input ${getFieldError('age') ? 'error' : ''}`}
        />
        {getFieldError('age') && (
          <div className="error-message">{getFieldError('age')}</div>
        )}
      </div>
    </div>
  );
};

export default Step2;