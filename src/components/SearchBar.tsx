import React, {useEffect, useId, useMemo, useRef, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {getCategoryById, searchTools, type ToolEntry} from '../lib/tools';
import {useRouter} from './Router';

interface SearchBarProps {
  placeholder?: string;
  autoFocus?: boolean;
  onSelect?: (tool: ToolEntry) => void;
  variant?: 'hero' | 'modal';
}

export function SearchBar({
  placeholder = 'Search tools...',
  autoFocus = false,
  onSelect,
  variant = 'hero',
}: SearchBarProps) {
  const {navigate} = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(variant === 'modal');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => searchTools(query), [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (variant === 'modal') {
      return;
    }
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [variant]);

  const handleChoose = (tool: ToolEntry) => {
    setIsOpen(false);
    setQuery('');
    if (onSelect) {
      onSelect(tool);
    }
    navigate(tool.href);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      setIsOpen(true);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (results.length > 0 && results[activeIndex]) {
        handleChoose(results[activeIndex]);
      }
    } else if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown = isOpen && (query.trim().length > 0 || variant === 'modal');

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        <Search
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-[#6B7280]"
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-label="Search VerdiTools"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`vt-transition w-full rounded-xl border border-[#E5E7EB] bg-white pl-11 pr-10 text-[15px] text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#166534] focus:outline-none focus:ring-4 focus:ring-[#DCFCE7]/70 ${
            variant === 'hero'
              ? 'h-13 shadow-[0_6px_24px_-16px_rgba(20,83,45,0.22)]'
              : 'h-12'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="vt-transition absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          id={listId}
          role="listbox"
          aria-label="Tool search results"
          className={`${
            variant === 'hero'
              ? 'absolute left-0 right-0 top-[calc(100%+8px)] z-30 border border-[#E5E7EB] shadow-[0_18px_40px_-20px_rgba(20,83,45,0.18)]'
              : 'mt-3 border-t border-[#E5E7EB] pt-2'
          } overflow-hidden rounded-xl bg-white text-left`}
        >
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-[#6B7280]">
              No tools match &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-[#F3F4F6]">
              {results.map((tool, index) => {
                const category = getCategoryById(tool.categoryId);
                const isActive = index === activeIndex;

                return (
                  <li key={tool.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => handleChoose(tool)}
                      className={`vt-transition flex w-full items-center justify-between gap-4 px-4 py-3 text-left ${
                        isActive ? 'bg-[#F0FDF4]' : 'hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-medium text-[#14532D]">
                            {tool.name}
                          </span>
                          <span className="text-xs text-[#6B7280]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-[#6B7280]">
                            {category?.name}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#6B7280]">
                          {tool.shortLabel}
                        </p>
                      </div>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-[#14532D]"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
