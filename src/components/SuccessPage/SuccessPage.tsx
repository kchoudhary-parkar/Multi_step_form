import React from 'react';
import './SuccessPage.css';
import type { FormData } from '../../types/types';

interface SuccessPageProps {
  formData: FormData;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ formData }) => {
  return (
    <div className="success-container">
      <div className="success-header">
        <div className="success-icon">✅</div>
        <h2>Form Submitted Successfully!</h2>
        <p>Thank you for completing the registration form. Here's a summary of your submitted information:</p>
      </div>
      
      <div className="success-content">
        <div className="summary-section">
          <h3>Personal Information</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Name:</span>
              <span className="summary-value">{formData.step1.name}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Email:</span>
              <span className="summary-value">{formData.step1.email}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Gender:</span>
              <span className="summary-value">{formData.step1.gender}</span>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h3>Preferences & Details</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Country:</span>
              <span className="summary-value">{formData.step2.country}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Contact Method:</span>
              <span className="summary-value">{formData.step2.contactMethod}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Age:</span>
              <span className="summary-value">{formData.step2.age} years</span>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h3>Address Information</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Address:</span>
              <span className="summary-value">{formData.step3.address}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">State/Province:</span>
              <span className="summary-value">{formData.step3.state}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Delivery Preference:</span>
              <span className="summary-value">{formData.step3.deliveryType}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="success-footer">
        <p>Your submission has been recorded and you will receive a confirmation email shortly.</p>
      </div>
    </div>
  );
};

export default SuccessPage;