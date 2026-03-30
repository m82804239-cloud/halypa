'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Maximize2,
  Heart,
  List,
  Shuffle,
  Repeat
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function MusicPlayer() {
  const { 
    currentTrack, 
    isPlaying, 
    playTrack, 
    pauseTrack, 
    resumeTrack,
    volume,
    setVolume,
    progress,
    tracks
  } = useMusicPlayer();

  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handlePlayPause = () => {
    if (!currentTrack) return;
    if (isPlaying) {
      pauseTrack();
    } else {
      resumeTrack();
    }
  };

  const handlePrev = () => {
    if (!currentTrack) return;
    const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : tracks.length - 1;
    playTrack(tracks[prevIndex]);
  };

  const handleNext = () => {
    if (!currentTrack) return;
    const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
    const nextIndex = currentIndex < tracks.length - 1 ? currentIndex + 1 : 0;
    playTrack(tracks[nextIndex]);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    if (value[0] > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentTrack) {
    return (
      <div className="h-24 bg-[#181818] border-t border-gray-800/50 flex items-center justify-center">
        <p className="text-gray-500">Select a track to play</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="h-24 bg-gradient-to-r from-[#181818] to-[#282828] border-t border-gray-800/50 flex items-center px-4"
    >
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/4 min-w-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="relative"
        >
          <Avatar className="w-14 h-14 rounded-md">
            <AvatarImage src={currentTrack.cover} alt={currentTrack.title} />
            <AvatarFallback>{currentTrack.title[0]}</AvatarFallback>
          </Avatar>
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-md">
              <div className="flex gap-0.5">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-[#1DB954] rounded-full"
                    animate={{
                      height: [8, 16, 8],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
        <div className="min-w-0">
          <p className="text-white font-medium truncate">{currentTrack.title}</p>
          <p className="text-gray-400 text-sm truncate">{currentTrack.artist}</p>
        </div>
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-[#1DB954]">
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      {/* Player Controls */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-xl mx-auto">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "text-gray-400 hover:text-white transition-colors",
              isShuffle && "text-[#1DB954]"
            )}
            onClick={() => setIsShuffle(!isShuffle)}
          >
            <Shuffle className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white transition-colors"
            onClick={handlePrev}
          >
            <SkipBack className="w-5 h-5" fill="currentColor" />
          </Button>
          <Button
            onClick={handlePlayPause}
            size="icon"
            className="w-10 h-10 rounded-full bg-white hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-black" fill="black" />
            ) : (
              <Play className="w-5 h-5 text-black ml-0.5" fill="black" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white transition-colors"
            onClick={handleNext}
          >
            <SkipForward className="w-5 h-5" fill="currentColor" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "text-gray-400 hover:text-white transition-colors",
              isRepeat && "text-[#1DB954]"
            )}
            onClick={() => setIsRepeat(!isRepeat)}
          >
            <Repeat className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-xs text-gray-400 w-10 text-right">{formatTime(progress)}</span>
          <Slider
            value={[progress]}
            max={225}
            step={1}
            className="flex-1 [&_[role=slider]]:bg-white [&_[role=slider]]:w-3 [&_[role=slider]]:h-3 [&_[role=slider]]:hover:scale-125 [&_[role=slider]]:transition-transform [&>span:first-child]:h-1 [&>span:first-child]:bg-gray-600 [&>span:first-child>span]:bg-[#1DB954] [&>span:first-child]:hover:[&>span]:bg-[#1ed760]"
          />
          <span className="text-xs text-gray-400 w-10">{currentTrack.duration}</span>
        </div>
      </div>

      {/* Volume & Extra Controls */}
      <div className="flex items-center gap-3 w-1/4 justify-end">
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <List className="w-4 h-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white"
            onClick={toggleMute}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume * 100]}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="w-24 [&_[role=slider]]:bg-white [&_[role=slider]]:w-3 [&_[role=slider]]:h-3 [&_[role=slider]]:hover:scale-125 [&_[role=slider]]:transition-transform [&>span:first-child]:h-1 [&>span:first-child]:bg-gray-600 [&>span:first-child>span]:bg-[#1DB954]"
          />
        </div>
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
