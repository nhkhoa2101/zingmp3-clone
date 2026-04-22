import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, ListMusic, Mic2, SquareArrowOutUpRight } from 'lucide-react';

export const Player = () => {
    return (
        <div className="fixed bottom-0 left-0 right-0 h-[90px] bg-zing-bg border-t border-zing-border px-5 flex items-center justify-between z-50">
            {/* Song Info */}
            <div className="flex items-center gap-3 w-[30%]">
                <div className="w-16 h-16 rounded overflow-hidden">
                    <img src="https://picsum.photos/seed/current/100/100" className="w-full h-full object-cover" alt="Current" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-white mb-1">Tên bài hát đang phát</span>
                    <span className="text-xs text-zing-text-secondary">Nghệ sĩ phát hành</span>
                </div>
                <div className="flex items-center gap-3 ml-4 opacity-70">
                    <button className="hover:text-zing-primary"><Shuffle size={18} /></button>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center flex-1 max-w-[40%]">
                <div className="flex items-center gap-6 mb-2">
                    <button className="hover:text-zing-primary"><Shuffle size={20} /></button>
                    <button className="hover:text-zing-primary"><SkipBack size={24} fill="currentColor" /></button>
                    <button className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center hover:scale-105 transition-transform">
                        <Play size={20} fill="white" className="ml-1" />
                    </button>
                    <button className="hover:text-zing-primary"><SkipForward size={24} fill="currentColor" /></button>
                    <button className="hover:text-zing-primary"><Repeat size={20} /></button>
                </div>
                <div className="flex items-center gap-3 w-full">
                    <span className="text-[10px] text-zing-text-secondary">00:00</span>
                    <div className="flex-1 h-[3px] bg-white/10 rounded-full relative group cursor-pointer">
                        <div className="absolute top-0 left-0 w-[30%] h-full bg-white group-hover:bg-zing-primary rounded-full transition-colors" />
                    </div>
                    <span className="text-[10px] text-white">04:20</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 justify-end w-[30%]">
                <button className="text-zing-text-secondary hover:text-white"><Mic2 size={18} /></button>
                <button className="text-zing-text-secondary hover:text-white"><SquareArrowOutUpRight size={18} /></button>
                <div className="flex items-center gap-2 group">
                    <Volume2 size={20} className="text-zing-text-secondary" />
                    <div className="w-20 h-[3px] bg-white/10 rounded-full relative cursor-pointer">
                        <div className="absolute top-0 left-0 w-[70%] h-full bg-white group-hover:bg-zing-primary rounded-full transition-colors" />
                    </div>
                </div>
                <div className="w-[1px] h-8 bg-zing-border mx-2" />
                <button className="bg-zing-sidebar hover:bg-zing-hover p-2 rounded flex items-center justify-center transition-colors">
                    <ListMusic size={20} />
                </button>
            </div>
        </div>
    );
};
