
export enum View {
  OVERVIEW = 'overview',
  TIMELINE = 'timeline',
  MEDICATIONS = 'medications',
  CARE_TEAM = 'care-team',
  COMM_HUB = 'comm-hub',
  REPORTS = 'reports',
  SETTINGS = 'settings'
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  instruction: string;
  why: string;
  status: 'taken' | 'pending' | 'missed';
  stockDaysLeft: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isSelf: boolean;
  avatar?: string;
}

export interface CareCircle {
  id: string;
  name: string;
  role: string;
  avatar: string;
  active?: boolean;
}
