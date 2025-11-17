import type { Step1Data, Step2Data, Step3Data } from '../types/types';
export const validateStep1 = (data: Step1Data): string[] => {
  const errors: string[] = [];
  if (!data.name.trim()) {
    errors.push('The name field is required.');
  } else {
    const nameParts = data.name.trim().split(/\s+/);
    if (nameParts.length < 2) {
      errors.push('Please enter your full name (first and last name).');
    } else if (nameParts.some(part => part.length < 2)) {
      errors.push('Each part of the name must be at least 2 characters long.');
    } else if (!/^[A-Za-z\s]+$/.test(data.name.trim())) {
      errors.push('Name can only contain letters and spaces.');
    }
  }
  if (!data.email.trim()) {
    errors.push('The email field is required.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('The email field must be a valid email address.');
  }

  if (!data.gender) {
    errors.push('Gender selection is required.');
  }

  return errors;
};

export const validateStep2 = (data: Step2Data): string[] => {
  const errors: string[] = [];

  if (!data.country) {
    errors.push('Country selection is required.');
  }

  if (!data.contactMethod) {
    errors.push('Preferred contact method selection is required.');
  }

  if (!data.age.trim()) {
    errors.push('The age field is required.');
  } else if (isNaN(Number(data.age))) {
    errors.push('Age must be a valid number.');
  } else if (Number(data.age) < 18) {
    errors.push('Age must be at least 18 years.');
  } else if (Number(data.age) > 120) {
    errors.push('Age must be less than 120 years.');
  }

  return errors;
};

export const validateStep3 = (data: Step3Data): string[] => {
  const errors: string[] = [];
  if (!data.address.trim()) {
    errors.push('The address field is required.');
  } else if (data.address.trim().length < 10) {
    errors.push('Address must be at least 10 characters long.');
  } else if (!/^[A-Za-z0-9\s,.-]+$/.test(data.address.trim())) {
    errors.push('Address cannot contain special symbols or code.');
  }

  if (!data.state) {
    errors.push('State selection is required.');
  }

  if (!data.deliveryType) {
    errors.push('Delivery type selection is required.');
  }

  return errors;
};
