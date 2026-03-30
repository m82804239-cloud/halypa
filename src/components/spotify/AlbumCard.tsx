'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Album, getSongsByAlbum } from '@/lib/music-data';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

interface AlbumCardProps {
  album: Album;
}

export default function AlbumCard({ album }: AlbumCardProps) {
  const { playPlaylist, setSelectedAlbum } = useMusicPlayer();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const songs = getSongsByAlbum(album.id);
    if (songs.length > 0) {
      playPlaylist(songs, 0);
    }
  };

  const handleClick = () => {
    setSelectedAlbum(album.id);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      className="card-hover bg-[#181818] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition-colors duration-300 group"
    >
      <div className="relative mb-4">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-full aspect-square object-cover rounded-md shadow-lg"
        />
        <button
          onClick={handlePlay}
          className="play-button absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1DB954] flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        >
          <Play className="w-6 h-6 text-black fill-current ml-1" />
        </button>
      </div>
      <h3 className="font-semibold text-white truncate">{album.title}</h3>
      <p className="text-sm text-[#b3b3b3] mt-1 truncate">
        {album.releaseYear} • {album.artist}
      </p>
    </motion.div>
  );
}
