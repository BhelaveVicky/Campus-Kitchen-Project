
export interface Student {
  id: string;
  name: string;
  status: 'active' | 'inactive';
  team: string;
  room?: string;
}

export interface MenuItem {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface SkipRequest {
  id: string;
  studentName: string;
  date: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  kitchenTeams: number;
  menuItems: number;
}
