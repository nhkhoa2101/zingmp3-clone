import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Search, 
  Settings, 
  Download,
  User,
  TrendingUp
} from 'lucide-react';
import { cn } from '../lib/utils';

const SUGGESTIONS = [
  "50 năm về sau",
  "bên ấy em có ai rồi",
  "cỏ dại và hoa dành dành",
  "hạt mưa vương vấn",
  "trạng thái mộng mơ",
  "mở lòng vì ai"
];

export const Header = () => {
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-[240px] right-0 h-[70px] bg-[rgba(23,15,35,0.8)] backdrop-blur-md flex items-center justify-between px-14 z-40">
      <div className="flex items-center gap-6 flex-1 max-w-[540px] relative" ref={dropdownRef}>
        <div className="flex items-center gap-4 text-[#8d8596]">
          <ArrowLeft size={24} className="cursor-not-allowed opacity-50" />
          <ArrowRight size={24} className="cursor-not-allowed opacity-50" />
        </div>
        
        <div className="flex-1 relative flex flex-col group">
          <div className={cn(
            "relative flex items-center w-full transition-all duration-200 h-10 px-10 transition-colors",
            isFocused ? "bg-[#34224f] rounded-t-2xl" : "bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.2)] rounded-full"
          )}>
            <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 transition-colors", isFocused ? "text-white" : "text-[#dadada]")} size={20} />
            <input 
              type="text" 
              placeholder="Tìm kiếm bài hát, nghệ sĩ, lời bài hát..."
              className="bg-transparent border-none outline-none w-full text-[14px] text-white placeholder-[#dadada]"
              onFocus={() => setIsFocused(true)}
            />
          </div>

          {isFocused && (
            <div className="absolute top-10 left-0 right-0 bg-[#34224f] rounded-b-2xl py-3 px-4 z-50 shadow-2xl">
              <h3 className="text-sm font-bold mb-3 text-white px-2">Đề xuất cho bạn</h3>
              <div className="flex flex-col">
                {SUGGESTIONS.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 px-2 hover:bg-white/10 rounded-md cursor-pointer transition-colors group">
                    <TrendingUp size={16} className="text-[#dadada] group-hover:text-white" />
                    <span className="text-sm text-[#dadada] group-hover:text-white">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="bg-[#9b4de0] px-5 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
          Nâng cấp tài khoản
        </button>
        <button className="bg-[rgba(255,255,255,0.1)] flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold hover:bg-[rgba(255,255,255,0.2)] transition-colors">
          <Download size={18} />
          <span>Tải bản Windows</span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.2)] transition-colors">
          <Icons.Settings size={20} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] overflow-hidden">
          <Icons.User size={24} />
        </button>
      </div>
    </header>
  );
};
import * as Icons from 'lucide-react';
