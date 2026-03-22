'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { Song, formatDuration } from '@/lib/music-data';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

interface TrackItemProps {
  song: Song;
  index: number;
  showAlbum?: boolean;
  showCover?: boolean;
}

export default function TrackItem({ song, index, showAlbum = true, showCover = true }: TrackItemProps) {
  const { currentSong, isPlaying, likedSongs, playSong, togglePlay, toggleLike } = useMusicPlayer();
  const [isHovered, setIsHovered] = useState(false);

  const isCurrentSong = currentSong?.id === song.id;
  const isLiked = likedSongs.has(song.id);

  const handlePlay = () => {
    if (isCurrentSong) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handlePlay}
      className={`grid grid-cols-[16px_4fr_3fr_1fr] md:grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2 rounded-md group cursor-pointer
        ${isCurrentSong ? 'bg-[#282828]' : 'hover:bg-[#ffffff1a]'}`}
    >
      {/* Index / Play Button */}
      <div className="flex items-center justify-center w-4">
        {isHovered || (isCurrentSong && isPlaying) ? (
          <button className="text-white">
            {isCurrentSong && isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>
        ) : (
          <span className={`text-sm ${isCurrentSong ? 'text-[#1DB954]' : 'text-[#b3b3b3]'}`}>
            {isCurrentSong && isPlaying ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="flex gap-0.5"
              >
                <div className="w-0.5 h-3 bg-[#1DB954] rounded" />
                <div className="w-0.5 h-4 bg-[#1DB954] rounded" />
                <div className="w-0.5 h-2 bg-[#1DB954] rounded" />
              </motion.div>
            ) : (
              index + 1
            )}
          </span>
        )}
      </div>

      {/* Title & Artist */}
      <div className="flex items-center gap-3 min-w-0">
        {showCover && (
          <img
            src={song.coverUrl}
            alt={song.album}
            className="w-10 h-10 rounded object-cover flex-shrink-0"
          />
        )}
        <div className="min-w-0">
          <p className={`font-medium truncate ${isCurrentSong ? 'text-[#1DB954]' : 'text-white'}`}>
            {song.title}
          </p>
          <p className="text-sm text-[#b3b3b3] truncate hover:underline">
            {song.artist}
          </p>
        </div>
      </div>

      {/* Album */}
      {showAlbum && (
        <div className="hidden md:flex items-center">
          <span className="text-sm text-[#b3b3b3] truncate hover:underline">
            {song.album}
          </span>
        </div>
      )}

      {/* Date Added (placeholder) */}
      <div className="hidden md:flex items-center">
        <span className="text-sm text-[#b3b3b3]">5 days ago</span>
      </div>

      {/* Duration & Actions */}
      <div className="flex items-center justify-end gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(song.id);
          }}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${
            isLiked ? 'opacity-100' : ''
          }`}
        >
          <Heart
            className={`w-4 h-4 ${isLiked ? 'fill-[#1DB954] text-[#1DB954]' : 'text-[#b3b3b3] hover:text-white'}`}
          />
        </button>
        <span className="text-sm text-[#b3b3b3]">
          {formatDuration(song.duration)}
        </span>
        <button
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#b3b3b3] hover:text-white"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
