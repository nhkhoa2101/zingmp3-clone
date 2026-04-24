import React from 'react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { mainNavItems, secondaryNavItems } from '../data/navigation';

export interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  tag?: string;
  id: string;
  isExpanded: boolean;
  key?: React.Key;
}

const NavItem = ({ icon, label, active, tag, id, isExpanded }: NavItemProps) => {
  const showPlayOnHover = id !== 'genres' && id !== 'top100';

  return (
    <div className={cn(
      "flex items-center cursor-pointer transition-all duration-200 group relative",
      isExpanded ? "gap-3 px-6 py-2" : "justify-center py-3",
      active ? "bg-[#393243] text-white" : "text-[#dadada] hover:text-white hover:bg-[#393243]/50"
    )}>
      {active && <div className={cn("absolute left-0 top-0 bottom-0 w-1 bg-zing-primary", !isExpanded && "w-0.5")} />}
      <span className={cn(
          "flex items-center justify-center transition-colors shrink-0",
          isExpanded ? "w-6 h-6" : "w-8 h-8",
          active ? "text-white" : "text-[#dadada] group-hover:text-white"
      )}>
        {icon}
      </span>
      
      {isExpanded && (
          <>
            <span className={cn(
                "text-[13px] font-bold tracking-tight flex-1 truncate",
                active ? "text-white" : "text-[#dadada] group-hover:text-white"
            )}>{label}</span>
            {tag && (
                <span className="bg-red-600 text-[8px] text-white px-1.5 py-0.5 rounded-sm font-bold uppercase ml-2 shrink-0 select-none">
                {tag}
                </span>
            )}
            
            {/* Hover Play Icon for all except genres/top100 */}
            {showPlayOnHover && (
                <Icons.CirclePlay size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-white shrink-0" />
            )}
          </>
      )}
    </div>
  );
};

interface SidebarProps {
  isExpanded?: boolean;
  onToggle?: () => void;
}

export const Sidebar = ({ isExpanded = true, onToggle }: SidebarProps) => {
  return (
    <aside className={cn(
        "fixed left-0 top-0 bottom-0 bg-[#231b2e] flex flex-col py-4 z-50 transition-all duration-300",
        isExpanded ? "w-[240px]" : "w-[70px]"
    )}>
      <div className={cn("mb-2 flex items-center h-12", isExpanded ? "px-6" : "justify-center")}>
        {isExpanded ? (
            <div className="flex flex-col">
                <img 
                    src="https://zmp3-static.zmdcdn.me/skins/zmp3-v6.1/images/backgrounds/logo-dark.svg" 
                    className="w-32 h-auto mb-1" 
                    alt="Zing MP3" 
                    referrerPolicy="no-referrer"
                />
                <span className="text-[10px] font-bold text-[#b5b0bb] ml-px tracking-wider uppercase truncate">MXH Âm Nhạc</span>
            </div>
        ) : (
            <img 
                src="https://i.postimg.cc/x1kJnyw1/image-2026-04-24-202630038.png" 
                className="w-10 h-10 object-contain hover:scale-110 transition-transform cursor-pointer" 
                alt="Zing MP3" 
                referrerPolicy="no-referrer"
            />
        )}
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
              isExpanded={isExpanded}
            />
          );
        })}
      </nav>

      <div className={cn("h-[1px] bg-[#393243] my-4 opacity-50", isExpanded ? "mx-6" : "mx-4")} />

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
              isExpanded={isExpanded}
            />
          );
        })}
        
        {isExpanded && (
            <div className="mt-4 px-5">
                <div className="bg-gradient-to-br from-[#721799] to-[#bf5ee1] p-4 rounded-xl text-center shadow-lg">
                    <p className="text-xs font-bold mb-3 leading-tight text-white px-2">Đăng nhập để khám phá playlist dành riêng cho bạn</p>
                    <button className="w-full bg-transparent border border-white/60 py-1.5 rounded-full text-xs font-bold uppercase hover:bg-white/10 transition-colors text-white">
                        Đăng Nhập
                    </button>
                </div>
            </div>
        )}
        
        {/* Placeholder for expansion if needed */}
        <div className="h-20" />
      </nav>

      <div className="mt-auto border-t border-[#393243] flex items-center">
        {isExpanded && (
            <button className="flex flex-1 items-center gap-3 px-6 py-4 text-white font-bold hover:opacity-80 transition-opacity text-[13px] group truncate">
              <Icons.Plus size={22} className="text-white shrink-0" />
              <span className="tracking-tight truncate">Tạo playlist mới</span>
            </button>
        )}
        <button 
            onClick={onToggle}
            className={cn(
                "flex items-center justify-center py-4 text-white transition-colors shrink-0 outline-none",
                isExpanded ? "px-4 border-l border-[#393243] hover:bg-[#393243]/50" : "w-full"
            )}
        >
            <div className={cn("rounded-full flex items-center justify-center bg-[#393243] hover:bg-[#4a4253] text-white", isExpanded ? "w-8 h-8" : "w-10 h-10")}>
               {isExpanded ? <Icons.ChevronLeft size={20} className="mr-0.5" /> : <Icons.ChevronRight size={22} className="ml-0.5" />}
            </div>
        </button>
      </div>
    </aside>
  );
};
