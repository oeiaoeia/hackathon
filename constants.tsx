
import { CareCircle, Medication, ChatMessage } from './types';

export const MOCK_MEDICATIONS: Medication[] = [
  {
    id: '1',
    name: 'Vitamin D + Omega 3',
    dosage: '2000 IU',
    time: '8:00 AM',
    instruction: 'Take with Food',
    why: 'Bone health & immune support',
    status: 'taken',
    stockDaysLeft: 28
  },
  {
    id: '2',
    name: 'Lisinopril',
    dosage: '10mg',
    time: '8:30 AM',
    instruction: 'Take with Morning Coffee',
    why: 'Controls high blood pressure',
    status: 'missed',
    stockDaysLeft: 12
  },
  {
    id: '3',
    name: 'Magnesium Glycinate',
    dosage: '400mg',
    time: '9:00 PM',
    instruction: 'Take with water before bed',
    why: 'Improves sleep quality',
    status: 'pending',
    stockDaysLeft: 3
  }
];

export const MOCK_CHATS: ChatMessage[] = [
  {
    id: '1',
    sender: 'Dr. Sarah Jenkins',
    text: 'Good morning, Michael. I reviewed the blood pressure logs you uploaded yesterday. The trends look much better this week.',
    time: '9:41 AM',
    isSelf: false,
    avatar: 'https://picsum.photos/seed/doctor/100/100'
  },
  {
    id: '2',
    sender: 'Dr. Sarah Jenkins',
    text: 'Are there any new symptoms we should be aware of regarding the dizziness?',
    time: '9:43 AM',
    isSelf: false
  },
  {
    id: '3',
    sender: 'Michael D.',
    text: 'Hi Dr. Jenkins. That\'s great to hear! The dizziness seems to happen mostly in the mornings right after taking the meds.',
    time: '9:45 AM',
    isSelf: true,
    avatar: 'https://picsum.photos/seed/caregiver/100/100'
  }
];

export const CARE_CIRCLES: CareCircle[] = [
  {
    id: '1',
    name: 'Sarah (You)',
    role: 'Active Profile',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    active: true
  },
  {
    id: '2',
    name: 'Mom',
    role: 'Dependent',
    avatar: 'https://picsum.photos/seed/mom/100/100'
  }
];
