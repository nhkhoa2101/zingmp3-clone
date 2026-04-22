/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MainContent } from './components/MainContent';
import { Player } from './components/Player';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlaySong = () => {
    setIsPlaying(true);
  };

  return (
    <div className="relative h-screen bg-zing-bg overflow-hidden">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="ml-[240px] h-full flex flex-col">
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
