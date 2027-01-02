'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

export const input =
  'block min-h-12 w-full rounded-control border-2 border-line bg-surface px-3 py-2 text-body text-ink placeholder:text-hint';

/** The page no longer loads again after a search, so the box has to follow the address when a link changes it. */
export function SearchInput({ words, ...rest }: ComponentProps<'input'> & { words: string; placeholder: string }) {
  const box = useRef<HTMLInputElement>(null);
  const before = useRef(words);
  useEffect(() => {
    const node = box.current!;
    // Whoever went on typing while the page arrived keeps what they wrote.
    if (node !== document.activeElement || node.value === before.current) node.value = words;
    before.current = words;
  }, [words]);
  // An address says nothing about words that nobody wrote.
  useEffect(() => {
    const { form } = box.current!;
    const clean = ({ formData }: FormDataEvent) => formData.get('q') || formData.delete('q');
    form?.addEventListener('formdata', clean);
    return () => form?.removeEventListener('formdata', clean);
  }, []);
  return <input maxLength={80} {...rest} ref={box} type="search" name="q" defaultValue={words} className={input} />;
}
