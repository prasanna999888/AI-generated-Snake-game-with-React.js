import React, { useState, useEffect, useCallback } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleKeyDown = useCallback((e: React.KeyboardEvent | KeyboardEvent) => {
    if (gameOver) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    switch (e.key) {
      case 'ArrowUp': case 'w': case 'W': if (direction.y !== 1) setNextDirection({ x: 0, y: -1 }); break;
      case 'ArrowDown': case 's': case 'S': if (direction.y !== -1) setNextDirection({ x: 0, y: 1 }); break;
      case 'ArrowLeft': case 'a': case 'A': if (direction.x !== 1) setNextDirection({ x: -1, y: 0 }); break;
      case 'ArrowRight': case 'd': case 'D': if (direction.x !== -1) setNextDirection({ x: 1, y: 0 }); break;
      case ' ': setIsPaused(prev => !prev); break;
    }
  }, [direction, gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isPaused || gameOver) return;
    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { x: head.x + nextDirection.x, y: head.y + nextDirection.y };
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true); return prevSnake;
        }
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true); return prevSnake;
        }
        const newSnake = [newHead, ...prevSnake];
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }
        setDirection(nextDirection);
        return newSnake;
      });
    };
    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [snake, nextDirection, food, isPaused, gameOver, score, highScore]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setFood(generateFood([{ x: 10, y: 10 }]));
    setGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  const handleMobileControl = (dir: Point) => {
    if (gameOver) return;
    if (dir.x !== 0 && direction.x === -dir.x) return;
    if (dir.y !== 0 && direction.y === -dir.y) return;
    setNextDirection(dir);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto screen-tear">
      <div className="flex justify-between w-full px-6 py-4 bg-[#080014] border-4 border-b-0 border-[#00ffff] relative z-10" style={{ maxWidth: '500px' }}>
        <div className="flex flex-col">
          <span className="text-[#ff00ff] text-xs font-pixel mb-2">DATA_FRAGMENTS</span>
          <span className="text-[#00ffff] text-3xl font-pixel">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#ff00ff] text-xs font-pixel mb-2">MAX_OVERFLOW</span>
          <span className="text-[#00ffff] text-3xl font-pixel">{highScore}</span>
        </div>
      </div>

      <div className="relative bg-[#080014] border-4 border-[#00ffff] z-0 shadow-[10px_10px_0px_#ff00ff]" style={{ width: '100%', maxWidth: '500px', aspectRatio: '1/1' }}>
        <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)', backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%` }} />

        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div key={`${segment.x}-${segment.y}-${index}`} className={`absolute ${isHead ? 'bg-[#00ffff]' : 'bg-[#00ffff]/70 border border-[#080014]'}`} style={{ left: `${(segment.x / GRID_SIZE) * 100}%`, top: `${(segment.y / GRID_SIZE) * 100}%`, width: `${100 / GRID_SIZE}%`, height: `${100 / GRID_SIZE}%` }} />
          );
        })}

        <div className="absolute bg-[#ff00ff] animate-pulse" style={{ left: `${(food.x / GRID_SIZE) * 100}%`, top: `${(food.y / GRID_SIZE) * 100}%`, width: `${100 / GRID_SIZE}%`, height: `${100 / GRID_SIZE}%` }} />

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-[#080014]/80 flex items-center justify-center z-20">
            <button onClick={() => setIsPaused(false)} className="px-6 py-4 border-4 border-[#00ffff] text-[#00ffff] font-pixel text-xl hover:bg-[#00ffff] hover:text-[#080014] transition-colors glitch" data-text="EXECUTE">
              EXECUTE
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-[#080014]/90 flex flex-col items-center justify-center z-20">
            <h2 className="text-[#ff00ff] text-3xl md:text-4xl font-pixel mb-4 glitch" data-text="FATAL_EXCEPTION">FATAL_EXCEPTION</h2>
            <p className="text-[#00ffff] mb-8 font-mono text-xl">MEMORY_DUMP: {score}</p>
            <button onClick={resetGame} className="px-6 py-4 border-4 border-[#ff00ff] text-[#ff00ff] font-pixel text-lg hover:bg-[#ff00ff] hover:text-[#080014] transition-colors">
              REBOOT_SEQUENCE
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 mt-6 w-full max-w-[240px] md:hidden">
        <div />
        <button onClick={() => handleMobileControl({x: 0, y: -1})} className="bg-[#080014] border-2 border-[#00ffff] text-[#00ffff] p-4 flex justify-center active:bg-[#00ffff] active:text-[#080014] font-pixel">^</button>
        <div />
        <button onClick={() => handleMobileControl({x: -1, y: 0})} className="bg-[#080014] border-2 border-[#00ffff] text-[#00ffff] p-4 flex justify-center active:bg-[#00ffff] active:text-[#080014] font-pixel">&lt;</button>
        <button onClick={() => handleMobileControl({x: 0, y: 1})} className="bg-[#080014] border-2 border-[#00ffff] text-[#00ffff] p-4 flex justify-center active:bg-[#00ffff] active:text-[#080014] font-pixel">v</button>
        <button onClick={() => handleMobileControl({x: 1, y: 0})} className="bg-[#080014] border-2 border-[#00ffff] text-[#00ffff] p-4 flex justify-center active:bg-[#00ffff] active:text-[#080014] font-pixel">&gt;</button>
      </div>

      <div className="mt-8 text-[#00ffff] text-lg font-mono text-center bg-[#080014] border-2 border-[#ff00ff] p-4 shadow-[4px_4px_0px_#00ffff] hidden md:block">
        &gt; INPUT: [W][A][S][D] OR [ARROWS]<br/>
        &gt; INTERRUPT: [SPACE]
      </div>
    </div>
  );
}
