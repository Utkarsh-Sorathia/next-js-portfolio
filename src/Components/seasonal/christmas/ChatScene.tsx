'use client';

import { useChristmas } from './ChristmasContext';
import { MenuForest } from './HeroTreeline';
import { MenuFlakes } from './MobileMenuDecor';

/**
 * Slow snow and a row of pines behind the chat messages. Dimmed once a conversation starts,
 * so it never competes with the text. The parent must be `relative`.
 */
export default function ChatScene({ dimmed }: { dimmed: boolean }) {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className={`xmas-chat-scene${dimmed ? ' xmas-chat-scene--dimmed' : ''}`} aria-hidden="true">
      <MenuFlakes />
      <MenuForest />
    </div>
  );
}
