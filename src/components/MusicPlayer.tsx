import React, { useState, useRef, useEffect } from 'react';

const PLAYLIST = [
  { id: 1, title: "SYS.AUDIO.01", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "SYS.AUDIO.02", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "SYS.AUDIO.03", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => { setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length); setIsPlaying(true); };
  const prevTrack = () => { setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length); setIsPlaying(true); };

  return (
    <div className="bg-[#080014] border-4 border-[#ff00ff] p-6 flex flex-col w-full shadow-[8px_8px_0px_#00ffff] relative screen-tear">
      <audio ref={audioRef} src={currentTrack.url} onEnded={nextTrack} />
      
      <div className="border-b-4 border-[#00ffff] pb-4 mb-6">
        <h3 className="text-[#ff00ff] font-pixel text-sm mb-4 glitch" data-text="AUDIO_STREAM_ACTIVE">AUDIO_STREAM_ACTIVE</h3>
        <p className="text-[#00ffff] text-3xl font-mono animate-pulse">&gt; {currentTrack.title}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-6">
        <div className="flex gap-4">
          <button onClick={prevTrack} className="w-12 h-12 border-4 border-[#00ffff] text-[#00ffff] font-pixel flex items-center justify-center hover:bg-[#00ffff] hover:text-[#080014] transition-colors">
            {'<<'}
          </button>
          <button onClick={togglePlay} className="w-16 h-12 border-4 border-[#ff00ff] text-[#ff00ff] font-pixel flex items-center justify-center hover:bg-[#ff00ff] hover:text-[#080014] transition-colors">
            {isPlaying ? '||' : '>'}
          </button>
          <button onClick={nextTrack} className="w-12 h-12 border-4 border-[#00ffff] text-[#00ffff] font-pixel flex items-center justify-center hover:bg-[#00ffff] hover:text-[#080014] transition-colors">
            {'>>'}
          </button>
        </div>
        
        <div className="flex flex-col items-start sm:items-end gap-2 w-full sm:w-auto">
          <span className="text-[#ff00ff] font-pixel text-[10px]">VOL_CTRL</span>
          <input 
            type="range" min="0" max="1" step="0.01" value={volume} 
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full sm:w-24 h-4 bg-[#080014] border-2 border-[#00ffff] appearance-none cursor-pointer accent-[#ff00ff]"
          />
        </div>
      </div>
      
      <div className="flex items-end gap-1 h-16 border-t-4 border-[#00ffff] pt-4">
        {[...Array(32)].map((_, i) => (
          <div 
            key={i} 
            className="flex-1 bg-[#ff00ff]"
            style={{ 
              height: isPlaying ? `${Math.max(10, Math.random() * 100)}%` : '10%',
              opacity: isPlaying ? 1 : 0.5
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
