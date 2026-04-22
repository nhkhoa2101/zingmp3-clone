import React from 'react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { mainNavItems, secondaryNavItems } from '../data/navigation';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  tag?: string;
  id: string;
  key?: React.Key;
}

const NavItem = ({ icon, label, active, tag, id }: NavItemProps) => {
  const showPlayOnHover = id !== 'genres' && id !== 'top100';

  return (
    <div className={cn(
      "flex items-center gap-3 px-6 py-2 cursor-pointer transition-all duration-200 group relative",
      active ? "bg-[#393243] text-white" : "text-[#dadada] hover:text-white hover:bg-[#393243]/50"
    )}>
      {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-zing-primary" />}
      <span className={cn(
          "w-6 h-6 flex items-center justify-center transition-colors",
          active ? "text-white" : "text-[#dadada] group-hover:text-white"
      )}>
        {icon}
      </span>
      <span className={cn(
          "text-[13px] font-bold tracking-tight flex-1",
          active ? "text-white" : "text-[#dadada] group-hover:text-white"
      )}>{label}</span>
      {tag && (
        <span className="bg-red-600 text-[8px] text-white px-1.5 py-0.5 rounded-sm font-bold uppercase ml-2 select-none">
          {tag}
        </span>
      )}
      
      {/* Hover Play Icon for all except genres/top100 */}
      {showPlayOnHover && (
          <Icons.CirclePlay size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-white" />
      )}
    </div>
  );
};

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-[#231b2e] flex flex-col py-4 z-50">
      <div className="px-6 mb-2">
        <div className="flex flex-col">
            <img 
                src="https://zmp3-static.zmdcdn.me/skins/zmp3-v6.1/images/backgrounds/logo-dark.svg" 
                className="w-32 h-auto mb-1" 
                alt="Zing MP3" 
                referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold text-[#b5b0bb] ml-px tracking-wider uppercase">MXH Âm Nhạc</span>
        </div>
      </div>

      <nav className="flex flex-col mt-4 space-y-1">
        {mainNavItems.map(item => {
          const IconComponent = (Icons as any)[item.iconName] || Icons.Music;
          
          // Special case for 'Phòng Nhạc' label matching
          let label = item.label;
          let tag = item.tag;
          if (item.id === 'radio') {
              label = 'Phòng Nhạc';
              tag = 'LIVE';
          }
          
          return (
            <NavItem 
              key={item.id} 
              id={item.id}
              icon={<IconComponent size={22} strokeWidth={1.5} />} 
              label={label} 
              active={item.active} 
              tag={tag} 
            />
          );
        })}
      </nav>

      <div className="h-[1px] bg-[#393243] mx-6 my-4 opacity-50" />

      <nav className="flex flex-col overflow-y-auto flex-1 scrollbar-hide space-y-1">
        {secondaryNavItems.map(item => {
          const IconComponent = (Icons as any)[item.iconName] || Icons.Music;
          return (
            <NavItem 
              key={item.id} 
              id={item.id}
              icon={<IconComponent size={22} strokeWidth={1.5} />} 
              label={item.label} 
              active={item.active} 
              tag={item.tag} 
            />
          );
        })}
        
        <div className="mt-4 px-5">
            <div className="bg-gradient-to-br from-[#721799] to-[#bf5ee1] p-4 rounded-xl text-center shadow-lg">
                <p className="text-xs font-bold mb-3 leading-tight text-white px-2">Đăng nhập để khám phá playlist dành riêng cho bạn</p>
                <button className="w-full bg-transparent border border-white/60 py-1.5 rounded-full text-xs font-bold uppercase hover:bg-white/10 transition-colors text-white">
                    Đăng Nhập
                </button>
            </div>
        </div>
        
        {/* Placeholder for expansion if needed */}
        <div className="h-20" />
      </nav>

      <div className="mt-auto pt-4 border-t border-[#393243]">
        <button className="flex items-center gap-3 px-6 py-3 text-white font-bold hover:text-white transition-colors w-full text-[13px] group">
          <Icons.Plus size={22} className="text-white" />
          <span className="tracking-tight">Tạo playlist mới</span>
        </button>
      </div>
    </aside>
  );
};
