export interface NavItemType {
  id: string;
  label: string;
  iconName: string;
  active?: boolean;
  tag?: string;
  path?: string;
}

export const mainNavItems: NavItemType[] = [
  { id: 'library', label: 'Thư Viện', iconName: 'Library' },
  { id: 'discover', label: 'Khám Phá', iconName: 'Compass', active: true },
  { id: 'zingchart', label: '#zingchart', iconName: 'TrendingUp' },
  { id: 'radio', label: 'Radio', iconName: 'Radio', tag: 'Live' },
];

export const secondaryNavItems: NavItemType[] = [
  { id: 'new-chart', label: 'BXH Nhạc Mới', iconName: 'Music' },
  { id: 'genres', label: 'Chủ Đề & Thể Loại', iconName: 'LayoutGrid' },
  { id: 'top100', label: 'Top 100', iconName: 'Star' },
];
