import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080014] text-[#00ffff] font-mono relative overflow-hidden flex flex-col scanlines static-bg">
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center border-b-4 border-[#ff00ff] bg-[#080014]">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-[#00ffff] animate-pulse"></div>
          <h1 className="text-2xl md:text-4xl font-pixel text-[#00ffff] glitch" data-text="SYS.CORE//NEON_BEATS">
            SYS.CORE//NEON_BEATS
          </h1>
        </div>
        <div className="text-[#ff00ff] font-pixel text-xs animate-pulse hidden md:block">
          STATUS: ONLINE
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 md:p-8 gap-8">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
          
          {/* Game Section */}
          <div className="flex flex-col items-center w-full order-2 lg:order-1">
            <SnakeGame />
          </div>

          {/* Music Player Section */}
          <div className="flex flex-col w-full order-1 lg:order-2 gap-8">
            <MusicPlayer />
            
            <div className="p-6 bg-[#080014] border-4 border-[#00ffff] shadow-[8px_8px_0px_#ff00ff] screen-tear">
              <h3 className="text-xl font-pixel text-[#ff00ff] mb-4 glitch" data-text="SYS.DIAGNOSTICS">
                SYS.DIAGNOSTICS
              </h3>
              <p className="text-[#00ffff] text-xl leading-relaxed font-mono">
                &gt; DIRECTIVE: CONSUME DATA FRAGMENTS.<br/>
                &gt; AVOID SELF-INTERSECTION.<br/>
                &gt; AUDIO STREAM: ACTIVE.<br/>
                &gt; AESTHETIC: GLITCH_ART_PROTOCOL.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <span className="px-3 py-1 bg-[#ff00ff] text-black font-pixel text-xs">CYBER</span>
                <span className="px-3 py-1 bg-[#00ffff] text-black font-pixel text-xs">PUNK</span>
                <span className="px-3 py-1 border-2 border-[#ff00ff] text-[#ff00ff] font-pixel text-xs animate-pulse">ERR_404</span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
