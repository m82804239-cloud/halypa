'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  CheckCircle, 
  Crown, 
  Shield, 
  User, 
  Star, 
  Heart, 
  Gift, 
  Users, 
  Plus,
  XCircle
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const availableGifts = [
  { name: 'Rose', icon: '🌹', price: 10 },
  { name: 'Heart', icon: '❤️', price: 15 },
  { name: 'Diamond', icon: '💎', price: 50 },
  { name: 'Crown', icon: '👑', price: 100 },
  { name: 'Music', icon: '🎵', price: 20 },
  { name: 'Star', icon: '⭐', price: 25 },
];

export default function ViewProfileModal() {
  const { 
    selectedUser, 
    isProfileModalOpen, 
    closeProfileModal, 
    currentUser,
    sendFriendRequest,
    sendMarriageProposal,
    sendGift
  } = useMusicPlayer();

  const [showGiftSelector, setShowGiftSelector] = useState(false);

  if (!selectedUser) return null;

  const isOwnProfile = currentUser.id === selectedUser.id;
  const canProposeMarriage = currentUser.gender !== selectedUser.gender;

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Admin': return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'Moderator': return <Shield className="w-4 h-4 text-blue-500" />;
      default: return <User className="w-4 h-4 text-gray-400" />;
    }
  };

  const getSubscriptionBadge = (subscription: string) => {
    switch (subscription) {
      case 'VIP': return <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">VIP</Badge>;
      case 'Premium': return <Badge className="bg-[#1DB954] text-white">Premium</Badge>;
      default: return <Badge variant="outline" className="text-gray-400">Free</Badge>;
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "w-4 h-4",
              star <= Math.round(rating) 
                ? "text-yellow-500 fill-yellow-500" 
                : "text-gray-600"
            )}
          />
        ))}
        <span className="text-sm text-gray-400 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <Dialog open={isProfileModalOpen} onOpenChange={closeProfileModal}>
      <DialogContent className="bg-[#181818] border-gray-800 text-white max-w-md w-full">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>User Profile</span>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh]">
          <div className="space-y-6 p-4">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-[#1DB954]">
                  <AvatarImage src={selectedUser.avatar} alt={selectedUser.username} />
                  <AvatarFallback className="text-2xl">{selectedUser.username[0]}</AvatarFallback>
                </Avatar>
                {selectedUser.isOnline && (
                  <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-[#181818]" />
                )}
              </div>
              
              <div className="mt-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  <h3 className="text-xl font-bold">{selectedUser.username}</h3>
                  {selectedUser.isVerified && <CheckCircle className="w-5 h-5 text-[#1DB954]" />}
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  {selectedUser.realName} {selectedUser.surname}
                </p>
                
                <div className="flex items-center justify-center gap-2 mt-3">
                  {getRoleIcon(selectedUser.role)}
                  {getSubscriptionBadge(selectedUser.subscription)}
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center">
              {renderStars(selectedUser.rating)}
            </div>

            {/* Bio */}
            <div className="bg-gray-900/50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Bio</h4>
              <p className="text-white">{selectedUser.bio || 'No bio yet'}</p>
            </div>

            {/* Hobbies */}
            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-2">Hobbies</h4>
              <div className="flex flex-wrap gap-2">
                {selectedUser.hobbies.length > 0 ? (
                  selectedUser.hobbies.map((hobby, index) => (
                    <Badge key={index} variant="outline" className="text-[#1DB954] border-[#1DB954]">
                      {hobby}
                    </Badge>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">No hobbies added</span>
                )}
              </div>
            </div>

            {/* Bad Habits */}
            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-2">Bad Habits</h4>
              <div className="flex flex-wrap gap-2">
                {selectedUser.badHabits.length > 0 ? (
                  selectedUser.badHabits.map((habit, index) => (
                    <Badge key={index} variant="outline" className="text-red-400 border-red-400">
                      <XCircle className="w-3 h-3 mr-1" />
                      {habit}
                    </Badge>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">No bad habits</span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-900/50 rounded-lg p-3 text-center">
                <Users className="w-5 h-5 text-[#1DB954] mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{selectedUser.friends.length}</p>
                <p className="text-xs text-gray-400">Friends</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-3 text-center">
                <Gift className="w-5 h-5 text-pink-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{selectedUser.gifts.length}</p>
                <p className="text-xs text-gray-400">Gifts</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-3 text-center">
                <Heart className="w-5 h-5 text-red-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{selectedUser.friendRequests.length}</p>
                <p className="text-xs text-gray-400">Requests</p>
              </div>
            </div>

            {/* Recent Gifts */}
            {selectedUser.gifts.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2">Recent Gifts</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.gifts.slice(0, 6).map((gift) => (
                    <div
                      key={gift.id}
                      className="bg-gray-900/50 rounded-lg p-2 text-center"
                      title={`From: ${gift.from}`}
                    >
                      <span className="text-2xl">{gift.icon}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {!isOwnProfile && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => sendFriendRequest(selectedUser.id)}
                    className="bg-[#1DB954] hover:bg-[#1ed760] text-black"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Add Friend
                  </Button>
                  <Button
                    onClick={() => setShowGiftSelector(!showGiftSelector)}
                    variant="outline"
                    className="border-[#1DB954] text-[#1DB954] hover:bg-[#1DB954]/10"
                  >
                    <Gift className="w-4 h-4 mr-2" />
                    Send Gift
                  </Button>
                </div>

                {canProposeMarriage && (
                  <Button
                    onClick={() => sendMarriageProposal(selectedUser.id)}
                    variant="outline"
                    className="w-full border-pink-500 text-pink-500 hover:bg-pink-500/10"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Marriage Proposal
                  </Button>
                )}

                {/* Gift Selector */}
                {showGiftSelector && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-gray-900/50 rounded-lg p-4"
                  >
                    <h4 className="text-sm font-medium text-gray-400 mb-3">Select a Gift</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {availableGifts.map((gift) => (
                        <button
                          key={gift.name}
                          onClick={() => {
                            sendGift(selectedUser.id, gift.name, gift.icon);
                            setShowGiftSelector(false);
                          }}
                          className="flex flex-col items-center p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
                        >
                          <span className="text-2xl">{gift.icon}</span>
                          <span className="text-xs text-gray-400 mt-1">{gift.name}</span>
                          <span className="text-xs text-[#1DB954]">{gift.price}M</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {/* Own Profile - Show Requests */}
            {isOwnProfile && (
              <div className="space-y-4">
                {currentUser.friendRequests.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Friend Requests</h4>
                    <div className="space-y-2">
                      {currentUser.friendRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between bg-gray-900/50 rounded-lg p-3">
                          <span className="text-white">{request.from}</span>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-[#1DB954] hover:bg-[#1ed760] text-black">
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-600 text-gray-400">
                              Decline
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentUser.marriageProposals.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Marriage Proposals</h4>
                    <div className="space-y-2">
                      {currentUser.marriageProposals.map((proposal) => (
                        <div key={proposal.id} className="flex items-center justify-between bg-gray-900/50 rounded-lg p-3">
                          <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4 text-pink-500" />
                            <span className="text-white">{proposal.from}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white">
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-600 text-gray-400">
                              Decline
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
