export interface ManagementMember {
  id: string;
  name: string;
  position: string;
  level: number;
  parentId?: string;
  initials: string;
  color: string;
  role: string;
  isOnline: boolean;
}

export const BDSHOP_MANAGEMENT: ManagementMember[] = [
  { id: 'm1', name: 'Zakir Hossain', position: 'Chief Executive Officer', level: 0, initials: 'ZH', color: 'bg-slate-900', role: 'Executive', isOnline: true },
  { id: 'm2', name: 'Rashedul Islam', position: 'Managing Director', level: 1, parentId: 'm1', initials: 'RI', color: 'bg-slate-800', role: 'Executive', isOnline: true },
  { id: 'm3', name: 'Mushfiqur Rahman', position: 'Head of Operations', level: 2, parentId: 'm2', initials: 'MR', color: 'bg-emerald-600', role: 'Operations', isOnline: true },
  { id: 'm4', name: 'Ariful Islam', position: 'Logistics Manager', level: 3, parentId: 'm3', initials: 'AI', color: 'bg-emerald-500', role: 'Operations', isOnline: true },
  { id: 'm5', name: 'Tanvir Ahmed', position: 'Warehouse Supervisor', level: 3, parentId: 'm3', initials: 'TA', color: 'bg-emerald-400', role: 'Operations', isOnline: false },
  { id: 'm6', name: 'Sadia Afrin', position: 'Head of Marketing', level: 2, parentId: 'm2', initials: 'SA', color: 'bg-blue-600', role: 'Marketing', isOnline: true },
  { id: 'm7', name: 'Kamrul Hassan', position: 'Digital Marketing Lead', level: 3, parentId: 'm6', initials: 'KH', color: 'bg-blue-500', role: 'Marketing', isOnline: true },
  { id: 'm8', name: 'Farhana Akter', position: 'Content Strategist', level: 3, parentId: 'm6', initials: 'FA', color: 'bg-blue-400', role: 'Marketing', isOnline: true },
  { id: 'm9', name: 'Mobin Hasan', position: 'Head of Customer Service', level: 2, parentId: 'm2', initials: 'MH', color: 'bg-amber-600', role: 'CS', isOnline: true },
  { id: 'm10', name: 'Anika Tabassum', position: 'CS Senior Supervisor', level: 3, parentId: 'm9', initials: 'AT', color: 'bg-amber-500', role: 'CS', isOnline: false },
  { id: 'm11', name: 'Fahim Shahriar', position: 'Tech Lead', level: 2, parentId: 'm2', initials: 'FS', color: 'bg-indigo-600', role: 'Tech', isOnline: true },
  { id: 'm12', name: 'Rakib Hasan', position: 'Senior Backend Dev', level: 3, parentId: 'm11', initials: 'RH', color: 'bg-indigo-500', role: 'Tech', isOnline: true },
  { id: 'm13', name: 'Nusrat Jahan', position: 'HR Manager', level: 2, parentId: 'm2', initials: 'NJ', color: 'bg-rose-600', role: 'HR', isOnline: true },
  { id: 'm14', name: 'Shohel Rana', position: 'Finance Manager', level: 2, parentId: 'm2', initials: 'SR', color: 'bg-cyan-600', role: 'Finance', isOnline: true },
];
