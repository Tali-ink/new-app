export type Offender = {
  id: string;
  name: string;
  nationalId: string;
  address: string;
  station: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string; // Using string for simplicity in mock data
  crimeType: 'Civil' | 'Criminal';
  crimeDescription: string;
  status: 'Detained' | 'Released' | 'Transferred' | 'On Bail';
  caseNumber: string;
  filingDate: string; // Using string for simplicity in mock data
  faceImageUrl: string;
  lastEditedBy: string;
  lastEditedAt: string; // Using string for simplicity in mock data
  offenderHistory: string;
  caseDetails: string;
};
