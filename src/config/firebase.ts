import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyArzYUCvqwqXBc-hsLjVRCqsiMTpvSj5ag',
  authDomain: 'israeli-radio-475c9.firebaseapp.com',
  projectId: 'israeli-radio-475c9',
  storageBucket: 'israeli-radio-475c9.firebasestorage.app',
  messagingSenderId: '534446777606',
  appId: '1:534446777606:web:70b46237e8a078a7b9aa87',
  measurementId: 'G-0RZN7LWF3R',
};

export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
