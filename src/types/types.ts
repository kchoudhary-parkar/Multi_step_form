export interface Step1Data {
  name: string;
  email: string;
  gender: string;
}

export interface Step2Data {
  country: string;
  contactMethod: string;
  age: string;
}

export interface Step3Data {
  address: string;
  state: string;
  deliveryType: string;
}

export interface FormData {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
}