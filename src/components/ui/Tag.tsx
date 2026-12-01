export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex h-7 items-center rounded-[5px] border border-line bg-ink-raised px-2.5 font-mono text-[0.8125rem] whitespace-nowrap text-paper-dim">
      {children}
    </span>
  );
}
