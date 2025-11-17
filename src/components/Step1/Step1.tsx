import React from 'react';
import './Step1.css';
import type { FormData } from '../../types/types';

interface Step1Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  getFieldError: (fieldName: string) => string | undefined;
  markFieldAsTouched: (fieldName: string) => void;
}

const Step1: React.FC<Step1Props> = ({ formData, setFormData, getFieldError, markFieldAsTouched }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,step1: {...prev.step1,[name]: value}
    }));
  };

  const handleBlur = (fieldName: string) => {
    markFieldAsTouched(fieldName);
  };

  return (
    <div className="step-container">
      <div className="step-header">
        <h2>Personal Information</h2>
        <p>Please fill in your basic details</p>
      </div>
      
      <div className="form-group">
        <label className="form-label">Full Name *</label>
        <input
          type="text"
          name="name"
          value={formData.step1.name}
          onChange={handleChange}
          onBlur={() => handleBlur('name')}
          placeholder="Enter your full name"
          className={`form-input ${getFieldError('name') ? 'error' : ''}`}
        />
        {getFieldError('name') && (
          <div className="error-message">{getFieldError('name')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Email Address *</label>
        <input
          type="email"
          name="email"
          value={formData.step1.email}
          onChange={handleChange}
          onBlur={() => handleBlur('email')}
          placeholder="Enter your email address"
          className={`form-input ${getFieldError('email') ? 'error' : ''}`}
        />
        {getFieldError('email') && (
          <div className="error-message">{getFieldError('email')}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Gender *</label>
        <div className="radio-group">
          {['Male', 'Female', 'Other'].map((option) => (
            <label key={option} className="radio-option">
              <input
                type="radio"
                name="gender"
                value={option}
                checked={formData.step1.gender === option}
                onChange={(e) => {
                  handleChange(e);
                  markFieldAsTouched('gender');
                }}
                className="radio-input"
              />
              <span className="radio-label">{option}</span>
            </label>
          ))}
        </div>
        {getFieldError('gender') && (
          <div className="error-message">{getFieldError('gender')}</div>
        )}
      </div>
    </div>
  );
};

export default Step1;