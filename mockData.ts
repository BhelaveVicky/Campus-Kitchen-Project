
import { Student, MenuItem, SkipRequest } from './types';

export const mockStudents: Student[] = [
  { id: '1', name: 'Rahul Sharma', status: 'active', team: 'Team Alpha', room: '101' },
  { id: '2', name: 'Priya Patel', status: 'active', team: 'Team Beta', room: '202' },
  { id: '3', name: 'Amit Singh', status: 'inactive', team: 'Team Gamma', room: '305' },
  { id: '4', name: 'Sonal Verma', status: 'active', team: 'Team Alpha', room: '112' },
  { id: '5', name: 'Deepak Kumar', status: 'active', team: 'Team Delta', room: '410' },
  { id: '6', name: 'Anjali Gupta', status: 'inactive', team: 'Team Beta', room: '208' },
];

export const weeklyMenu: MenuItem[] = [
  { day: 'Monday', breakfast: 'Poha & Chai', lunch: 'Rajma Chawal', dinner: 'Mix Veg & Roti' },
  { day: 'Tuesday', breakfast: 'Aloo Paratha', lunch: 'Kadi Chawal', dinner: 'Paneer Butter Masala' },
  { day: 'Wednesday', breakfast: 'Sandwich', lunch: 'Veg Biryani', dinner: 'Dal Tadka & Rice' },
  { day: 'Thursday', breakfast: 'Oatmeal/Daliya', lunch: 'Chole Bhature', dinner: 'Alu Gobhi & Roti' },
  { day: 'Friday', breakfast: 'Bread Pakora', lunch: 'Egg Curry/Paneer', dinner: 'Palak Paneer' },
  { day: 'Saturday', breakfast: 'Upma', lunch: 'Dal Baati Churma', dinner: 'Special Thali' },
  { day: 'Sunday', breakfast: 'Puri Sabji', lunch: 'Veg Pulao', dinner: 'Custom Choice' },
];

export const mockRequests: SkipRequest[] = [
  { id: '101', studentName: 'Rahul Sharma', date: '2025-05-15', reason: 'Fever and chills', status: 'pending' },
  { id: '102', studentName: 'Priya Patel', date: '2025-05-16', reason: 'Exam preparation', status: 'pending' },
  { id: '103', studentName: 'Amit Singh', date: '2025-05-14', reason: 'Traveling home', status: 'approved' },
];
