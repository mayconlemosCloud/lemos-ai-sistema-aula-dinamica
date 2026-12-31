const matches = (query: string) => window.matchMedia?.(query).matches ?? false;

export const isWide = () => matches("(min-width:900px)");
export const prefersReducedMotion = () => matches("(prefers-reduced-motion:reduce)");
export const hasHover = () => matches("(hover:hover)");
