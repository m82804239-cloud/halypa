'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  Heart,
  ThumbsDown,
  Download,
  Share2,
  MessageCircle,
  Send,
  Clock,
  Music2,
  Building2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Song, SongComment, formatDuration } from '@/lib/music-data';

interface SongDetailModalProps {
  song: Song;
  onClose: () => void;
}

export default function SongDetailModal({ song, onClose }: SongDetailModalProps) {
  const [liked, setLiked] = useState(song.liked || false);
  const [likes, setLikes] = useState(song.likes);
  const [dislikes, setDislikes] = useState(song.dislikes);
  const [disliked, setDisliked] = useState(false);
  const [showFullLyrics, setShowFullLyrics] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<SongComment[]>(song.comments || []);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
      setLiked(false);
    } else {
      setLikes(likes + 1);
      setLiked(true);
      if (disliked) {
        setDislikes(dislikes - 1);
        setDisliked(false);
      }
    }
  };

  const handleDislike = () => {
    if (disliked) {
      setDislikes(dislikes - 1);
      setDisliked(false);
    } else {
      setDislikes(dislikes + 1);
      setDisliked(true);
      if (liked) {
        setLikes(likes - 1);
        setLiked(false);
      }
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: SongComment = {
        id: `c${Date.now()}`,
        userId: 'user-1',
        userName: 'Aman Halypa',
        userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        content: newComment,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${song.title} - ${song.artist}`,
          text: `HALYPA platformasynda "${song.title}" aýdymyny diňle!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  // Show only first few lines of lyrics by default
  const displayLyrics = showFullLyrics
    ? song.lyrics
    : song.lyrics?.split('\n').slice(0, 6).join('\n');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-[#282828] to-[#282828]/95 z-10 p-4 border-b border-[#3e3e3e]">
          <div className="flex items-center justify-between">
            <h2 className="text-white text-lg font-bold">Aýdym maglumaty</h2>
            <button
              onClick={onClose}
              className="p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Song Cover and Info */}
          <div className="flex gap-4">
            <img
              src={song.coverUrl}
              alt={song.title}
              className="w-32 h-32 rounded-lg object-cover shadow-lg"
            />
            <div className="flex-1">
              <h3 className="text-white text-xl font-bold">{song.title}</h3>
              <p className="text-[#b3b3b3] text-sm mt-1">{song.artist}</p>
              <p className="text-[#b3b3b3] text-xs mt-1">{song.album}</p>
              <div className="flex items-center gap-2 mt-2 text-[#b3b3b3] text-xs">
                <Clock className="w-3 h-3" />
                <span>{formatDuration(song.duration)}</span>
              </div>
            </div>
          </div>

          {/* Studio Info */}
          {song.studio && (
            <div className="flex items-center gap-2 px-4 py-3 bg-[#3e3e3e]/50 rounded-lg">
              <Building2 className="w-4 h-4 text-[#1DB954]" />
              <div>
                <p className="text-[#b3b3b3] text-xs">Ýazylan studiýasy</p>
                <p className="text-white text-sm font-medium">{song.studio}</p>
              </div>
            </div>
          )}

          {/* Like/Dislike Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full transition-all',
                liked
                  ? 'bg-[#1DB954] text-black'
                  : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
              )}
            >
              <Heart className={cn('w-5 h-5', liked && 'fill-current')} />
              <span className="font-medium">{formatNumber(likes)}</span>
            </button>
            <button
              onClick={handleDislike}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full transition-all',
                disliked
                  ? 'bg-red-500 text-white'
                  : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
              )}
            >
              <ThumbsDown className={cn('w-5 h-5', disliked && 'fill-current')} />
              <span className="font-medium">{formatNumber(dislikes)}</span>
            </button>
          </div>

          {/* Lyrics */}
          {song.lyrics && (
            <div className="bg-[#3e3e3e]/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Music2 className="w-4 h-4 text-[#1DB954]" />
                <h4 className="text-white text-sm font-semibold">Aýdym sözleri</h4>
              </div>
              <pre className="text-[#b3b3b3] text-sm whitespace-pre-wrap font-sans">
                {displayLyrics}
                {!showFullLyrics && song.lyrics && song.lyrics.split('\n').length > 6 && (
                  <span className="text-[#1DB954]">...</span>
                )}
              </pre>
              {song.lyrics && song.lyrics.split('\n').length > 6 && (
                <button
                  onClick={() => setShowFullLyrics(!showFullLyrics)}
                  className="flex items-center gap-1 text-[#1DB954] text-sm mt-3 hover:underline"
                >
                  {showFullLyrics ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      Ýygnat
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      Dowamyny gör
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {/* Download & Share */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-colors">
              <Download className="w-4 h-4" />
              Ýükla ({formatNumber(song.downloads)} ýükleme)
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#3e3e3e] text-white rounded-full font-semibold text-sm hover:bg-[#4e4e4e] transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Paýlaş
            </button>
          </div>

          {/* Comments Section */}
          <div className="border-t border-[#3e3e3e] pt-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-[#1DB954]" />
              <h4 className="text-white text-lg font-bold">Teswirler ({comments.length})</h4>
            </div>

            {/* Add Comment */}
            <div className="flex gap-3 mb-4">
              <img
                src="https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
                alt="Your avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                  placeholder="Teswir ýaz..."
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-full border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                />
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className={cn(
                    'p-2 rounded-full transition-colors',
                    newComment.trim()
                      ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                      : 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                  )}
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg"
                >
                  <img
                    src={comment.userImage}
                    alt={comment.userName}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm font-medium">
                        {comment.userName}
                      </span>
                      <span className="text-[#b3b3b3] text-xs">{comment.date}</span>
                    </div>
                    <p className="text-[#b3b3b3] text-sm mt-1 break-words">
                      {comment.content}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button className="flex items-center gap-1 text-[#b3b3b3] text-xs hover:text-[#1DB954] transition-colors">
                        <Heart className="w-3 h-3" />
                        {comment.likes}
                      </button>
                      <button className="text-[#b3b3b3] text-xs hover:text-white transition-colors">
                        Jogap ber
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
