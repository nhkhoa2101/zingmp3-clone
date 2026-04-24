/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MainContent } from './components/MainContent';
import { Player } from './components/Player';
import { cn } from './lib/utils';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarExpanded(false);
      } else {
        setIsSidebarExpanded(true);
      }
    };
    
    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePlaySong = () => {
    setIsPlaying(true);
  };

  return (
    <div className="relative h-screen bg-zing-bg overflow-hidden">
      {/* Fixed Sidebar */}
      <Sidebar isExpanded={isSidebarExpanded} onToggle={() => setIsSidebarExpanded(!isSidebarExpanded)} />

      {/* Main Container */}
      <div className={cn(
          "h-full flex flex-col transition-all duration-300",
          isSidebarExpanded ? "ml-[240px]" : "ml-[70px]"
      )}>
        {/* Fixed Header (within container) */}
        <Header />

        {/* Scrollable Main Content */}
        <div className="flex-1 overflow-y-auto pt-[70px] pb-[90px]">
          <MainContent onPlaySong={handlePlaySong} />
        </div>
      </div>

      {/* Fixed Player - Only shown when isPlaying is true */}
      {isPlaying && <Player />}
    </div>
  );
}
