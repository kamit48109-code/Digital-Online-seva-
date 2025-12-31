
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'ration',
    title: 'Ration Card',
    description: 'Apply for new ration card or updates to existing household data.',
    icon: 'fa-solid fa-wheat-awn',
    color: 'bg-emerald-500',
    price: 150,
    helpLink: '/help/ration',
    requiresBiometrics: true
  },
  {
    id: 'pan',
    title: 'PAN Card',
    description: 'Fresh application or corrections for Permanent Account Number.',
    icon: 'fa-solid fa-address-card',
    color: 'bg-blue-600',
    price: 150,
    helpLink: '/help/pan',
    requiresBiometrics: true
  },
  {
    id: 'voter',
    title: 'Voter ID',
    description: 'Registration for new voters or transfer of electoral constituency.',
    icon: 'fa-solid fa-id-card-clip',
    color: 'bg-indigo-600',
    price: 50,
    helpLink: '/help/voter',
    requiresBiometrics: true
  },
  {
    id: 'naksha',
    title: 'नक्शा (Map)',
    description: 'Access official revenue maps and schedule maps for land surveys and documentation.',
    icon: 'fa-solid fa-map-location-dot',
    color: 'bg-teal-600',
    price: 200,
    helpLink: '/help/naksha',
    requiresBiometrics: false // Service 4
  },
  {
    id: 'mutation',
    title: 'दाखिल खारिज (Mutation)',
    description: 'Apply for land mutation after purchase, gift, or inheritance. Update your name in the official revenue records.',
    icon: 'fa-solid fa-file-signature',
    color: 'bg-lime-600',
    price: 350,
    helpLink: '/help/mutation',
    requiresBiometrics: false // Service 5
  },
  {
    id: 'schedule',
    title: 'सिडियुल (Schedule)',
    description: 'Detailed land schedule reports and certified plot identification documents.',
    icon: 'fa-solid fa-file-lines',
    color: 'bg-cyan-600',
    price: 150,
    helpLink: '/help/schedule',
    requiresBiometrics: false // Service 6
  },
  {
    id: 'batwara',
    title: 'बटवारा (Partition)',
    description: 'Legal land partition and distribution services among family shareholders.',
    icon: 'fa-solid fa-arrows-split-up-and-left',
    color: 'bg-amber-600',
    price: 300,
    helpLink: '/help/batwara',
    requiresBiometrics: false // Service 7
  },
  {
    id: 'khatiyan',
    title: 'खतियान (Land Records)',
    description: 'Download digitized land records, Khatiyan, and Register-II details.',
    icon: 'fa-solid fa-scroll',
    color: 'bg-rose-600',
    price: 100,
    helpLink: '/help/khatiyan',
    requiresBiometrics: false // Service 8
  },
  {
    id: 'aadhar',
    title: 'Aadhar Update',
    description: 'Update your address, phone number, or biometric data.',
    icon: 'fa-solid fa-fingerprint',
    color: 'bg-orange-500',
    price: 100,
    helpLink: '/help/aadhar',
    requiresBiometrics: true
  },
  {
    id: 'driving',
    title: 'Driving License',
    description: 'Learning license, permanent license, or renewal applications.',
    icon: 'fa-solid fa-car-side',
    color: 'bg-slate-700',
    price: 500,
    helpLink: '/help/driving',
    requiresBiometrics: true
  },
  {
    id: 'passport',
    title: 'Passport Seva',
    description: 'Appointment booking and fresh passport issuance services.',
    icon: 'fa-solid fa-passport',
    color: 'bg-sky-600',
    price: 1500,
    helpLink: '/help/passport',
    requiresBiometrics: true
  },
  {
    id: 'income-cert',
    title: 'Income Certificate',
    description: 'Official certification of annual household income for scholarship and subsidy purposes.',
    icon: 'fa-solid fa-money-bill-trend-up',
    color: 'bg-blue-500',
    price: 0,
    helpLink: '/help/income-cert',
    requiresBiometrics: true
  },
  {
    id: 'caste-cert',
    title: 'Caste Certificate',
    description: 'Community certificate for SC/ST/OBC categories to avail reservation benefits.',
    icon: 'fa-solid fa-users-rectangle',
    color: 'bg-orange-600',
    price: 10,
    helpLink: '/help/caste-cert',
    requiresBiometrics: true
  },
  {
    id: 'residence-cert',
    title: 'Residential Certificate',
    description: 'Proof of permanent or temporary residence (Domicile) for local state benefits.',
    icon: 'fa-solid fa-house-chimney-window',
    color: 'bg-indigo-500',
    price: 10,
    helpLink: '/help/residence-cert',
    requiresBiometrics: true
  }
];
