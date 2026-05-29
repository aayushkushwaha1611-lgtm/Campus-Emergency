export type Category = 'Medical' | 'Lab Issue' | 'Harassment' | 'Infrastructure' | 'Security';
export type Priority = 'High' | 'Normal';
export type Status = 'Pending' | 'In Progress' | 'Resolved';

export interface EmergencyReport {
  id: string;
  category: Category;
  location: string;
  description: string;
  priority: Priority;
  status: Status;
  timestamp: string;
  anonymous: boolean;
  phone?: string;
}
