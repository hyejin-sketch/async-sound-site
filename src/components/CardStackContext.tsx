"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type ActiveCardContextValue = {
  activeIndex: number;
  markCardVisible: (index: number, visible: boolean) => void;
};

const ActiveCardContext = createContext<ActiveCardContextValue | null>(null);

// Several stacked cards can be geometrically "in the viewport" at once
// (a covered card underneath never actually leaves it), so the active one
// is whichever visible index is highest — i.e. the one actually on top.
export function ActiveCardProvider({ children }: { children: ReactNode }) {
  const visible = useRef<Set<number>>(new Set());
  const [activeIndex, setActiveIndex] = useState(0);

  const markCardVisible = useCallback((index: number, isVisible: boolean) => {
    if (isVisible) visible.current.add(index);
    else visible.current.delete(index);
    setActiveIndex(visible.current.size > 0 ? Math.max(...visible.current) : 0);
  }, []);

  const value = useMemo(
    () => ({ activeIndex, markCardVisible }),
    [activeIndex, markCardVisible]
  );

  return (
    <ActiveCardContext.Provider value={value}>
      {children}
    </ActiveCardContext.Provider>
  );
}

export function useActiveCardIndex() {
  return useContext(ActiveCardContext)?.activeIndex ?? 0;
}

export function useRegisterCardVisibility() {
  const ctx = useContext(ActiveCardContext);
  return ctx?.markCardVisible ?? (() => {});
}
