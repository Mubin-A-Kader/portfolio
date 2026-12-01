/** True for unfilled placeholder copy such as "[Your role]". */
export function isPlaceholder(value?: string | null): boolean {
  return !value || /^\s*\[[\s\S]*\]\s*$/.test(value);
}
