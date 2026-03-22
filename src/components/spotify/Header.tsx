'use client';

import { Menu } from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { currentUser } from '@/lib/music-data';
import { Button } from '@/components/ui/button';

export default function Header({ showSearch = false }: { showSearch?: boolean }) {
  const { openMobileMenu, isLoggedIn, loggedInUser } = useMusicPlayer();
  const user = isLoggedIn && loggedInUser ? loggedInUser : currentUser;

  return (
    <header className="flex items-center justify-between p-4">
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={openMobileMenu}
        className="lg:hidden text-white hover:bg-[#282828]"
      >
        <Menu className="w-6 h-6" />
      </Button>

      {/* Welcome Message */}
      <div className="flex-1 lg:flex-none">
        {isLoggedIn ? (
          <h1 className="text-white text-xl sm:text-2xl font-bold text-center lg:text-left">
            Hoş geldin, <span className="text-[#1DB954]">{user.name}</span>
          </h1>
        ) : (
          <h1 className="text-white text-xl sm:text-2xl font-bold text-center lg:text-left">
            <span className="text-[#1DB954]">HALYPA</span> - Türkmen musluki
          </h1>
        )}
      </div>

      {/* Spacer for desktop */}
      <div className="hidden lg:block flex-1" />
    </header>
  );
}
