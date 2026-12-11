'use client';

import { useEffect, useRef, useState } from 'react';
import { KBarProvider, KBarPortal, KBarPositioner, KBarSearch, KBarAnimator, useKBar } from 'kbar';
import { useRouter } from 'next/navigation';
import RenderResults from '@/Components/core/RenderResults';
import SnowCap from '@/Components/seasonal/christmas/SnowCap';
import ChristmasLights from '@/Components/seasonal/christmas/ChristmasLights';
import { SLEIGH_EVENT } from '@/Components/seasonal/christmas/HeroTreeline';
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext';

/**
 * Search field of the palette. kbar always focuses it on open (its `autoFocus` can't be turned
 * off), which pops up the on-screen keyboard and hides half the list on phones. On touch devices
 * we release that focus straight away, so the keyboard only opens when the field is tapped.
 */
function PaletteSearch({ placeholder }: { placeholder: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  // Only mounted in the browser (inside KBarPortal), so reading matchMedia here is safe.
  const [touch] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches);
  // "none" keeps the keyboard from flashing up in the moment before the blur below.
  const [quiet, setQuiet] = useState(touch);

  // Runs after kbar's own focus effect, since child effects run first.
  useEffect(() => {
    if (!touch) return;
    wrapRef.current?.querySelector('input')?.blur();
    setQuiet(false);
  }, [touch]);

  return (
    <div ref={wrapRef}>
      <KBarSearch
        className="w-full py-5 px-6 bg-transparent outline-none text-lg text-white placeholder:text-zinc-500 border-b border-white/5"
        defaultPlaceholder={placeholder}
        inputMode={quiet ? 'none' : 'text'}
      />
    </div>
  );
}

function KBarContent({ children }: { children: React.ReactNode }) {
  // We use this inner component to access useKBar state
  const { decor, lights } = useChristmas();
  return (
    <>
      <KBarPortal>
        <KBarPositioner className="fixed inset-0 bg-black/80 backdrop-blur-[2px] z-[99999] flex items-start justify-center pt-[15vh] px-4">
          <KBarAnimator className={`relative w-full max-w-[600px] bg-[#0c0c0e] border border-white/10 rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden scale-in ${decor ? 'xmas-kbar' : ''}`}>
            <SnowCap />
            <div className="flex flex-col">
              <div className="relative z-10">
                <PaletteSearch placeholder={decor ? "Search Santa's list..." : 'Type a command or search...'} />
                <ChristmasLights />
              </div>
              {/* Room for the bulbs, so they don't hang over the first heading */}
              {lights && <div className="h-4 shrink-0" aria-hidden="true" />}
              <RenderResults />
              <div className="px-6 py-4 bg-zinc-900/30 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                    <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded border border-white/10 text-white">Enter</kbd>
                    <span>Select</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                    <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded border border-white/10 text-white">↑↓</kbd>
                    <span>Navigate</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">
                  <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded border border-white/10 text-white">Esc</kbd>
                  <span>Close</span>
                </div>
              </div>
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </>
  );
}

export default function KBarWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { decor } = useChristmas();

  const actions = [
    {
      id: 'home',
      name: 'Home',
      shortcut: ['g', 'h'],
      keywords: 'home index profile',
      perform: () => router.push('/'),
      section: 'Navigation',
      subtitle: 'Back to the start',
    },
    {
      id: 'about',
      name: 'About',
      shortcut: ['g', 'a'],
      keywords: 'about me education profile',
      perform: () => {
        const element = document.getElementById('about');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#about');
        }
      },
      section: 'Navigation',
      subtitle: 'Get to know me',
    },
    {
      id: 'skills',
      name: 'Skills',
      shortcut: ['g', 's'],
      keywords: 'skills tech stack technologies',
      perform: () => {
        const element = document.getElementById('skills');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#skills');
        }
      },
      section: 'Navigation',
      subtitle: 'My technical stack',
    },
    {
      id: 'projects',
      name: 'Projects',
      shortcut: ['g', 'p'],
      keywords: 'projects work portfolio layout',
      perform: () => {
        const element = document.getElementById('projects');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#projects');
        }
      },
      section: 'Navigation',
      subtitle: 'View my recent works',
    },
    {
      id: 'experience',
      name: 'Experience',
      shortcut: ['g', 'e'],
      keywords: 'experience work history jobs',
      perform: () => {
        const element = document.getElementById('experience');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#experience');
        }
      },
      section: 'Navigation',
      subtitle: 'My professional journey',
    },
    {
      id: 'services',
      name: 'Services',
      shortcut: ['g', 'v'],
      keywords: 'services offerings what i do',
      perform: () => {
        const element = document.getElementById('services');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#services');
        }
      },
      section: 'Navigation',
      subtitle: 'What I can do for you',
    },
    {
      id: 'blogs',
      name: 'Blogs',
      shortcut: ['g', 'b'],
      keywords: 'blogs writing tutorials reading',
      perform: () => router.push('/blogs'),
      section: 'Navigation',
      subtitle: 'Read my latest thoughts',
    },
    {
      id: 'contact',
      name: 'Contact',
      shortcut: ['g', 'c'],
      keywords: 'contact email message reach out',
      perform: () => {
        const element = document.getElementById('contact');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#contact');
        }
      },
      section: 'Navigation',
      subtitle: 'Get in touch with me',
    },
    // Socials
    {
      id: 'linkedin',
      name: 'LinkedIn',
      shortcut: ['s', 'l'],
      keywords: 'linkedin social connect professional',
      perform: () => window.open('https://www.linkedin.com/in/utkarsh-sorathia-a9292b22a', '_blank'),
      section: 'Socials',
      subtitle: 'Connect professionally',
    },
    {
      id: 'github',
      name: 'GitHub',
      shortcut: ['s', 'g'],
      keywords: 'github social code repo',
      perform: () => window.open('https://github.com/Utkarsh-Sorathia', '_blank'),
      section: 'Socials',
      subtitle: 'View my repositories',
    },

    // Utilities
    {
      id: 'resume',
      name: 'Download Resume',
      shortcut: ['d', 'r'],
      keywords: 'resume cv download pdf',
      perform: () => {
        const link = document.createElement('a');
        link.href = '/Utkarsh-Sorathia-CV.pdf';
        link.download = 'UtkarshSorathia.pdf';
        link.click();
      },
      section: 'Utilities',
      subtitle: 'Get a copy of my CV',
    },
    {
      id: 'chat',
      name: 'Chat with AI',
      shortcut: ['c'],
      keywords: 'ai assistant chat bot help',
      perform: () => {
        // Find the chat button and click it
        const chatButton = document.querySelector('button[aria-label="Open AI Assistant"]') as HTMLButtonElement;
        if (chatButton) chatButton.click();
      },
      section: 'Utilities',
      subtitle: 'Talk to my virtual self',
    },

    // Seasonal
    ...(decor
      ? [
          {
            id: 'santa',
            name: 'Call Santa',
            shortcut: ['h', 'o'],
            keywords: 'santa christmas sleigh reindeer ho ho ho snow xmas',
            perform: () => {
              // The sleigh lives in the home hero; on other pages it takes off when home loads.
              if (!document.querySelector('.xmas-sleigh')) {
                router.push('/');
                return;
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.dispatchEvent(new Event(SLEIGH_EVENT));
            },
            section: 'Christmas',
            subtitle: 'Send the sleigh across the sky',
          },
        ]
      : []),
  ];

  return (
    <KBarProvider actions={actions}>
      <KBarContent>
        {children}
      </KBarContent>
    </KBarProvider>
  );
}
