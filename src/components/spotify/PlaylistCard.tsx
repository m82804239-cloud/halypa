'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Playlist, getSongById } from '@/lib/music-data';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

interface PlaylistCardProps {
  playlist: Playlist;
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  const { playPlaylist, setSelectedPlaylist } = useMusicPlayer();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const songs = playlist.songs
      .map(id => getSongById(id))
      .filter((s): s is NonNullable<typeof s> => s !== undefined);
    if (songs.length > 0) {
      playPlaylist(songs, 0);
    }
  };

  const handleClick = () => {
    setSelectedPlaylist(playlist.id);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      className="card-hover bg-[#181818] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition-colors duration-300 group"
    >
      <div className="relative mb-4">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-full aspect-square object-cover rounded-md shadow-lg"
        />
        <button
          onClick={handlePlay}
          className="play-button absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1DB954] flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        >
          <Play className="w-6 h-6 text-black fill-current ml-1" />
        </button>
      </div>
      <h3 className="font-semibold text-white truncate">{playlist.name}</h3>
      <p className="text-sm text-[#b3b3b3] mt-1 truncate line-clamp-2">
        {playlist.description}
      </p>
    </motion.div>
  );
}
