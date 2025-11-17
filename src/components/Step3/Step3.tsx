import React from 'react';
import './Step3.css';
import type { FormData } from '../../types/types';

interface Step3Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  getFieldError: (fieldName: string) => string | undefined;
  markFieldAsTouched: (fieldName: string) => void;
}

const Step3: React.FC<Step3Props> = ({ formData, setFormData, getFieldError, markFieldAsTouched }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,step3: {...prev.step3,[name]: value}
    }));
  };

  const handleBlur = (fieldName: string) => {
    markFieldAsTouched(fieldName);
  };

  return (
    <div className="step-container">
      <div className="step-header">
        <h2>Address Information</h2>
        <p>Please provide your address and delivery preferences</p>
      </div>

      <div className="form-group">
        <label className="form-label">Address *</label>
        <input
          type="text"
          name="address"
          value={formData.step3.address}
          onChange={handleChange}
          onBlur={() => handleBlur('address')}
          placeholder="Enter your full address"
          className={`form-input ${getFieldError('address') ? 'error' : ''}`}
        />
        {getFieldError('address') && (
          <div className="error-message">{getFieldError('address')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">State/Province *</label>
        <select 
          name="state" 
          value={formData.step3.state} 
          onChange={handleChange}
          onBlur={() => handleBlur('state')}
          className={`form-select ${getFieldError('state') ? 'error' : ''}`}
        >
          <option value="">Select your state/province</option>
          <option value="Maharashtra">Maharashtra</option>
          <option value="Gujarat">Gujarat</option>
          <option value="Delhi">Delhi</option>
          <option value="Karnataka">Karnataka</option>
          <option value="Tamil Nadu">Tamil Nadu</option>
          <option value="Uttar Pradesh">Uttar Pradesh</option>
        </select>
        {getFieldError('state') && (
          <div className="error-message">{getFieldError('state')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Delivery Preference *</label>
        <div className="radio-group">
          {['Home Delivery', 'Office Delivery', 'Pickup Point'].map((option) => (
            <label key={option} className="radio-option">
              <input
                type="radio"
                name="deliveryType"
                value={option}
                checked={formData.step3.deliveryType === option}
                onChange={(e) => {
                  handleChange(e);
                  markFieldAsTouched('deliveryType');
                }}
                className="radio-input"
              />
              <span className="radio-label">{option}</span>
            </label>
          ))}
        </div>
        {getFieldError('deliveryType') && (
          <div className="error-message">{getFieldError('deliveryType')}</div>
        )}
      </div>
    </div>
  );
};

export default Step3;