'use client';

import { Song } from '@/lib/music-data';
import TrackItem from './TrackItem';
import { Play, Shuffle } from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

interface TrackListProps {
  songs: Song[];
  showAlbum?: boolean;
  showCover?: boolean;
  showHeader?: boolean;
}

export default function TrackList({ songs, showAlbum = true, showCover = true, showHeader = true }: TrackListProps) {
  const { playPlaylist, isShuffled, toggleShuffle } = useMusicPlayer();

  const handlePlayAll = () => {
    playPlaylist(songs, 0);
  };

  return (
    <div>
      {showHeader && (
        <>
          {/* Play/Shuffle Controls */}
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={handlePlayAll}
              className="w-14 h-14 rounded-full bg-[#1DB954] flex items-center justify-center hover:scale-105 transition-transform shadow-xl"
            >
              <Play className="w-6 h-6 text-black fill-current ml-1" />
            </button>
            <button
              onClick={toggleShuffle}
              className={`p-2 rounded-full border border-[#b3b3b3] hover:border-white transition-colors ${
                isShuffled ? 'border-[#1DB954] text-[#1DB954]' : 'text-[#b3b3b3]'
              }`}
            >
              <Shuffle className="w-5 h-5" />
            </button>
          </div>

          {/* Header Row */}
          <div className="grid grid-cols-[16px_4fr_3fr_1fr] md:grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
            <div className="flex items-center justify-center">#</div>
            <div className="flex items-center">Title</div>
            {showAlbum && <div className="hidden md:flex items-center">Album</div>}
            <div className="hidden md:flex items-center">Date Added</div>
            <div className="flex items-center justify-end">
              {/* Clock icon placeholder */}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="1" />
                <path d="M12 6v6l4 2" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </>
      )}

      {/* Track List */}
      <div className="space-y-1">
        {songs.map((song, index) => (
          <TrackItem
            key={song.id}
            song={song}
            index={index}
            showAlbum={showAlbum}
            showCover={showCover}
          />
        ))}
      </div>
    </div>
  );
}
