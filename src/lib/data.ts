import type { Offender } from '@/types';

export const offenders: Offender[] = [
  {
    id: 'off-001',
    name: 'John Doe',
    nationalId: '123456789',
    address: '123 Main St, Anytown, USA',
    station: 'Central Precinct',
    gender: 'Male',
    age: 34,
    crimeType: 'Criminal',
    crimeDescription: 'Burglary of a residential property.',
    status: 'Detained',
    caseNumber: 'CASE-2023-001',
    filingDate: '2023-10-26',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'Officer Smith',
    lastEditedAt: '2023-10-27T10:00:00Z',
    offenderHistory: 'Previous convictions for petty theft in 2018 and 2020. Completed probation successfully.',
    caseDetails: 'Caught on surveillance footage breaking into a home. Stolen items recovered. Awaiting trial.',
  },
  {
    id: 'off-002',
    name: 'Jane Smith',
    nationalId: '987654321',
    address: '456 Oak Ave, Anytown, USA',
    station: 'North Precinct',
    gender: 'Female',
    age: 39,
    crimeType: 'Civil',
    crimeDescription: 'Breach of contract with a local business.',
    status: 'Released',
    caseNumber: 'CASE-2023-002',
    filingDate: '2023-09-15',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'Admin',
    lastEditedAt: '2023-10-20T14:30:00Z',
    offenderHistory: 'No prior criminal record. One previous civil dispute settled out of court.',
    caseDetails: 'Civil lawsuit filed by plaintiff for non-payment of services rendered. Offender released pending court date.',
  },
  {
    id: 'off-003',
    name: 'Alex Johnson',
    nationalId: '555666777',
    address: '789 Pine Ln, Anytown, USA',
    station: 'South Precinct',
    gender: 'Other',
    age: 25,
    crimeType: 'Criminal',
    crimeDescription: 'Vandalism and public disturbance.',
    status: 'On Bail',
    caseNumber: 'CASE-2023-003',
    filingDate: '2023-10-01',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'Officer Davis',
    lastEditedAt: '2023-10-15T11:00:00Z',
    offenderHistory: 'Multiple arrests for minor offenses, including public intoxication and trespassing.',
    caseDetails: 'Witnesses identified Alex Johnson spray-painting graffiti on a public monument. Bail was posted by family.',
  },
  {
    id: 'off-004',
    name: 'Emily White',
    nationalId: '111222333',
    address: '321 Maple Dr, Anytown, USA',
    station: 'Central Precinct',
    gender: 'Female',
    age: 32,
    crimeType: 'Criminal',
    crimeDescription: 'Shoplifting from a department store.',
    status: 'Transferred',
    caseNumber: 'CASE-2023-004',
    filingDate: '2023-11-05',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'Officer Brown',
    lastEditedAt: '2023-11-06T09:15:00Z',
    offenderHistory: 'First-time offender.',
    caseDetails: 'Apprehended by store security with unpaid merchandise. Transferred to county jail due to overcrowding at the precinct.',
  },
  {
    id: 'off-005',
    name: 'Michael Brown',
    nationalId: '444555666',
    address: '654 Birch Rd, Anytown, USA',
    station: 'West Precinct',
    gender: 'Male',
    age: 46,
    crimeType: 'Criminal',
    crimeDescription: 'Aggravated assault.',
    status: 'Detained',
    caseNumber: 'CASE-2023-005',
    filingDate: '2023-11-10',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'Officer Jones',
    lastEditedAt: '2023-11-10T18:00:00Z',
    offenderHistory: 'History of violent offenses, including a prior conviction for battery.',
    caseDetails: 'Arrested following a physical altercation. Victim sustained significant injuries. Held without bail pending investigation.',
  },
];

export const getOffenderById = (id: string): Offender | undefined => {
  return offenders.find((o) => o.id === id);
};

export const addOffender = (data: Omit<Offender, 'id' | 'faceImageUrl' | 'lastEditedBy' | 'lastEditedAt' | 'offenderHistory' | 'caseDetails'>): Offender => {
  const newOffender: Offender = {
    ...data,
    id: `off-${Math.random().toString(36).substr(2, 9)}`,
    nationalId: data.nationalId || 'Unknown',
    faceImageUrl: 'https://placehold.co/100x100.png',
    lastEditedBy: 'System',
    lastEditedAt: new Date().toISOString(),
    offenderHistory: 'No prior history recorded.',
    caseDetails: 'Case details pending.',
  };
  offenders.unshift(newOffender); // Add to the beginning of the list
  return newOffender;
};


export const stats = {
  totalOffenders: 5,
  detained: 2,
  released: 1,
  onBail: 1,
  transferred: 1,
};

export const registrationsByTime = [
  { name: 'Jan', total: Math.floor(Math.random() * 20) + 10 },
  { name: 'Feb', total: Math.floor(Math.random() * 20) + 10 },
  { name: 'Mar', total: Math.floor(Math.random() * 20) + 10 },
  { name: 'Apr', total: Math.floor(Math.random() * 20) + 10 },
  { name: 'May', total: Math.floor(Math.random() * 20) + 10 },
  { name: 'Jun', total: Math.floor(Math.random() * 20) + 10 },
];

export const crimeTypeDistribution = [
  { name: 'Criminal', value: 4, fill: 'hsl(var(--chart-1))' },
  { name: 'Civil', value: 1, fill: 'hsl(var(--chart-2))' },
];

export const statusDistribution = [
  { name: 'Detained', value: 2, fill: 'hsl(var(--chart-1))' },
  { name: 'Released', value: 1, fill: 'hsl(var(--chart-2))' },
  { name: 'On Bail', value: 1, fill: 'hsl(var(--chart-3))' },
  { name: 'Transferred', value: 1, fill: 'hsl(var(--chart-4))' },
];
