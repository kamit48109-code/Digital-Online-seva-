
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  price: number;
  helpLink: string;
  requiresBiometrics?: boolean;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'retailer';
  fullName: string;
  shopName?: string;
  email?: string;
  mobileNumber?: string;
  aadharNumber?: string;
  panNumber?: string;
  status: 'Active' | 'Pending' | 'Rejected';
  registeredAt?: string;
  customPassword?: string;
}

export interface Application {
  id: string;
  serviceId: string;
  serviceName: string;
  fullName: string;
  dob: string;
  fatherName: string;
  mobileNumber: string;
  status: 'Pending' | 'Processed' | 'Approved' | 'Rejected';
  submittedAt: string;
  documentName: string;
  documentUrl?: string;
  photoName?: string;
  photoUrl?: string;
  signatureName?: string;
  signatureUrl?: string;
  processedDocumentName?: string;
  processedDocumentUrl?: string;
  amountPaid: number;
  userId?: string;
  roleAtSubmission?: string;
  assignedToId?: string;
  assignedToName?: string;
  remark?: string; 
  // Specialized data fields
  rationType?: 'New' | 'AddName';
  additionalNames?: string[];
  addressInfo?: {
    state: string;
    block: string;
    anumandal: string;
    panchayat: string;
    postOffice: string;
    pinCode: string;
  };
  landInfo?: {
    district: string;
    anchal: string;
    halka: string;
    mauja: string;
  };
}

export type ViewState = 'home' | 'form' | 'admin' | 'status' | 'receipt' | 'login' | 'register' | 'forget-password';

export interface FormData {
  fullName: string;
  dob: string;
  fatherName: string;
  mobileNumber: string;
  document: File | null;
  photo: File | null;
  signature: File | null;
  // Dynamic fields
  rationType?: 'New' | 'AddName';
  additionalNames: string[];
  state: string;
  block: string;
  anumandal: string;
  panchayat: string;
  postOffice: string;
  pinCode: string;
  district: string;
  anchal: string;
  halka: string;
  mauja: string;
}
