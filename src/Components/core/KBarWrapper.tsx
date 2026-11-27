'use client';

import { KBarProvider, KBarPortal, KBarPositioner, KBarSearch, KBarAnimator } from 'kbar';
import { Search } from 'lucide-react';
import Strings from '@/constants/strings';
import { useRouter } from 'next/navigation';
import RenderResults from '@/Components/core/RenderResults';

function KBarContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <KBarPortal>
        {/* Same look as the chat panel: frosted beige body under a forest header */}
        <KBarPositioner className="fixed inset-0 z-[99999] flex items-start justify-center bg-ink/35 px-4 pt-[14vh] backdrop-blur-[3px]">
          <KBarAnimator className="glass w-full max-w-[600px] overflow-hidden rounded-3xl bg-canvas/95">
            <div className="flex flex-col">
              <div className="flex items-center gap-3 bg-ink px-5 py-4 text-canvas">
                <Search className="h-5 w-5 shrink-0 opacity-70" aria-hidden="true" />
                <KBarSearch
                  className="w-full bg-transparent text-base text-canvas outline-none placeholder:text-canvas/55 sm:text-lg"
                  defaultPlaceholder="Where to? Type a page or action…"
                  autoFocus={typeof window !== 'undefined' && window.innerWidth > 768}
                />
                <kbd className="hidden shrink-0 rounded-md border border-canvas/25 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-canvas/70 sm:inline-block">
                  Esc
                </kbd>
              </div>
              <RenderResults />
              <div className="flex items-center gap-5 border-t border-line px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                <span className="flex items-center gap-1.5">
                  <kbd className={kbdClass}>↵</kbd> Select
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className={kbdClass}>↑↓</kbd> Navigate
                </span>
                <span className="ml-auto flex items-center gap-1.5">
                  <kbd className={kbdClass}>⌘K</kbd> Toggle
                </span>
              </div>
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </>
  );
}

const kbdClass = 'rounded-md border border-line bg-white/60 px-1.5 py-0.5 text-ink';

export default function KBarWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();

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
      perform: () => window.open(Strings.linkedInLink, '_blank', 'noopener'),
      section: 'Socials',
      subtitle: 'Connect professionally',
    },
    {
      id: 'github',
      name: 'GitHub',
      shortcut: ['s', 'g'],
      keywords: 'github social code repo',
      perform: () => window.open(Strings.githubLink, '_blank', 'noopener'),
      section: 'Socials',
      subtitle: 'View my repositories',
    },
    {
      id: 'upwork',
      name: 'Upwork',
      shortcut: ['s', 'u'],
      keywords: 'upwork freelance hire contract',
      perform: () => window.open(Strings.upworkLink, '_blank', 'noopener'),
      section: 'Socials',
      subtitle: 'Hire me for freelance work',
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
  ];

  return (
    <KBarProvider actions={actions}>
      <KBarContent>
        {children}
      </KBarContent>
    </KBarProvider>
  );
}
