import { collection, addDoc, getDocs, doc, getDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import type { Offender } from '@/types';

export const getOffenders = async (): Promise<Offender[]> => {
  const querySnapshot = await getDocs(collection(db, "offenders"));
  const offenders: Offender[] = [];
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    offenders.push({
      id: doc.id,
      ...data,
      filingDate: (data.filingDate as Timestamp).toDate().toISOString().split('T')[0],
      lastEditedAt: (data.lastEditedAt as Timestamp).toDate().toISOString(),
    } as Offender);
  });
  return offenders;
};

export const getOffenderById = async (id: string): Promise<Offender | undefined> => {
  const docRef = doc(db, "offenders", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      filingDate: (data.filingDate as Timestamp).toDate().toISOString().split('T')[0],
      lastEditedAt: (data.lastEditedAt as Timestamp).toDate().toISOString(),
    } as Offender;
  } else {
    return undefined;
  }
};

export const addOffender = async (data: Omit<Offender, 'id' | 'faceImageUrl' | 'lastEditedBy' | 'lastEditedAt' | 'offenderHistory' | 'caseDetails' | 'filingDate'> & { filingDate: Date }): Promise<Offender> => {
  const newOffenderData = {
    ...data,
    filingDate: Timestamp.fromDate(data.filingDate),
    nationalId: data.nationalId || 'Unknown',
    faceImageUrl: data.faceImage || 'https://placehold.co/100x100.png',
    lastEditedBy: 'System',
    lastEditedAt: Timestamp.now(),
    offenderHistory: 'No prior history recorded.',
    caseDetails: 'Case details pending.',
  };
  
  delete (newOffenderData as any).faceImage;

  const docRef = await addDoc(collection(db, "offenders"), newOffenderData);
  
  return {
    ...newOffenderData,
    id: docRef.id,
    filingDate: newOffenderData.filingDate.toDate().toISOString().split('T')[0],
    lastEditedAt: newOffenderData.lastEditedAt.toDate().toISOString(),
  };
};

export const getDashboardData = async () => {
  const offenders = await getOffenders();
  
  const totalOffenders = offenders.length;
  const detained = offenders.filter(o => o.status === 'Detained').length;
  const released = offenders.filter(o => o.status === 'Released').length;
  const onBail = offenders.filter(o => o.status === 'On Bail').length;
  const transferred = offenders.filter(o => o.status === 'Transferred').length;

  const stats = {
    totalOffenders,
    detained,
    released,
    onBail,
    transferred,
  };

  const registrationsByTime = [
    { name: 'Jan', total: 0 },
    { name: 'Feb', total: 0 },
    { name: 'Mar', total: 0 },
    { name: 'Apr', total: 0 },
    { name: 'May', total: 0 },
    { name: 'Jun', total: 0 },
  ];

  offenders.forEach(offender => {
      // The filingDate is in YYYY-MM-DD format. We need to account for timezone when creating the date.
      const date = new Date(offender.filingDate + 'T00:00:00');
      const month = date.getMonth();
      const currentYear = new Date().getFullYear();
      
      // Only count offenders registered in the current year and within the first 6 months.
      if (date.getFullYear() === currentYear && month >= 0 && month < 6) {
          registrationsByTime[month].total++;
      }
  });

  const crimeTypeDistribution = [
    { name: 'Criminal', value: offenders.filter(o => o.crimeType === 'Criminal').length, fill: 'hsl(var(--chart-1))' },
    { name: 'Civil', value: offenders.filter(o => o.crimeType === 'Civil').length, fill: 'hsl(var(--chart-2))' },
  ];

  const statusDistribution = [
    { name: 'Detained', value: detained, fill: 'hsl(var(--chart-1))' },
    { name: 'Released', value: released, fill: 'hsl(var(--chart-2))' },
    { name: 'On Bail', value: onBail, fill: 'hsl(var(--chart-3))' },
    { name: 'Transferred', value: transferred, fill: 'hsl(var(--chart-4))' },
  ];

  return {
      stats,
      registrationsByTime,
      crimeTypeDistribution,
      statusDistribution
  }

}
