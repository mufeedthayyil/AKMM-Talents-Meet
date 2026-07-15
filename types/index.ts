export type UserRole = 'ADMIN' | 'LEADER' | 'ASSISTANT' | 'STUDENT';

export interface UserRecord {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string | null;
  team_id?: string | null;
  created_at?: string;
}

export interface TeamRecord {
  id: string;
  name: string;
  color: string;
  logo_url?: string | null;
  leader_id?: string | null;
  assistant_id?: string | null;
  total_points?: number;
  rank?: number;
  created_at?: string;
}

export interface StudentRecord {
  id: string;
  uid: string;
  name: string;
  gender: string;
  category: 'Junior' | 'Senior';
  team_id: string;
  photo_url?: string | null;
  created_at?: string;
  updated_at?: string;
}
