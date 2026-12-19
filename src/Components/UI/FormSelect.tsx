'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, type LucideIcon } from 'lucide-react';

export interface FormSelectOption {
  value: string;
  icon?: LucideIcon;
}

interface FormSelectProps {
  id: string;
  value: string;
  options: FormSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
}

/**
 * Styled replacement for a native <select>. Focus stays on the trigger and the highlighted option
 * is announced through aria-activedescendant (the WAI-ARIA "select-only combobox" pattern).
 */
const FormSelect = ({ id, value, options, onChange, placeholder = 'Choose one', disabled, required }: FormSelectProps) => {
  const listId = useId();
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  // Scrollbars are hidden site-wide, so a fade shows that the list continues.
  const [moreBelow, setMoreBelow] = useState(false);

  const selected = options.find((option) => option.value === value);
  const SelectedIcon = selected?.icon;
  const optionId = (index: number) => `${listId}-${index}`;

  const updateFade = () => {
    const list = listRef.current;
    if (list) setMoreBelow(list.scrollHeight - list.scrollTop - list.clientHeight > 4);
  };

  // Scrolls the list only, never the page.
  const reveal = (index: number) => {
    const list = listRef.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    const gap = 6;
    if (item.offsetTop - gap < list.scrollTop) list.scrollTop = item.offsetTop - gap;
    else if (item.offsetTop + item.offsetHeight + gap > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight + gap - list.clientHeight;
    }
  };

  const openList = () => {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
  };

  const highlight = (index: number) => {
    const next = Math.min(options.length - 1, Math.max(0, index));
    setActive(next);
    reveal(next);
  };

  useEffect(() => {
    if (!open) return;
    reveal(active);
    updateFade();
    const closeOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
    // Only when the list opens: later moves are revealed by highlight().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const typeAhead = (key: string) => {
    const now = Date.now();
    const text = (now - typed.current.at < 600 ? typed.current.text : '') + key.toLowerCase();
    typed.current = { text, at: now };
    const index = options.findIndex((option) => option.value.toLowerCase().startsWith(text));
    if (index < 0) return;
    if (!open) setOpen(true);
    highlight(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || (e.altKey && !e.key.startsWith('Arrow'))) return;

    if (e.key === 'Tab') {
      setOpen(false);
    } else if (e.key === 'Escape') {
      if (!open) return;
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) choose(active);
      else openList();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) highlight(active + (e.key === 'ArrowDown' ? 1 : -1));
      else openList();
    } else if (open && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      highlight(e.key === 'Home' ? 0 : options.length - 1);
    } else if (e.key.length === 1) {
      typeAhead(e.key);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-required={required}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        // Some browsers click a button when Space is released, which would undo handleKeyDown.
        onKeyUp={(e) => e.key === ' ' && e.preventDefault()}
        className={`xmas-snow-input w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-zinc-800/50 border text-left outline-none transition-all focus-visible:ring-2 focus-visible:ring-(--primaryColor) focus-visible:border-transparent disabled:opacity-50 ${
          open ? 'border-(--primaryColor)' : 'border-zinc-700/50 hover:border-zinc-600'
        }`}
      >
        {SelectedIcon && <SelectedIcon className="w-4 h-4 shrink-0 text-indigo-400" aria-hidden="true" />}
        <span className={`flex-1 truncate ${selected ? '' : 'text-zinc-500'}`}>{selected?.value ?? placeholder}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-indigo-400' : 'text-zinc-500'}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-zinc-700/70 bg-zinc-900 shadow-2xl shadow-black/60"
          >
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              // Chrome makes scrollable lists tabbable, and Tab must go to the next field instead.
              tabIndex={-1}
              aria-labelledby={`${id}-label`}
              onScroll={updateFade}
              className="relative max-h-[268px] overflow-y-auto overscroll-contain p-1.5"
            >
              {options.map(({ value: option, icon: Icon }, index) => {
                const isSelected = option === value;
                const isActive = index === active;
                return (
                  <li
                    key={option}
                    id={optionId(index)}
                    role="option"
                    data-cursor="hover"
                    aria-selected={isSelected}
                    // Keeps focus on the trigger.
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseMove={() => !isActive && setActive(index)}
                    onClick={() => choose(index)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors ${
                      isActive ? 'bg-(--primaryColor)/20 text-white' : 'text-zinc-300'
                    }`}
                  >
                    {Icon && (
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive || isSelected ? 'bg-(--primaryColor) text-white' : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="flex-1">{option}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />}
                  </li>
                );
              })}
            </ul>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-zinc-900 to-transparent transition-opacity ${
                moreBelow ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FormSelect;
