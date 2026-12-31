import { useServerInsertedHTML } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const MEDIA = "(prefers-color-scheme: dark)";
const NO_TRANSITIONS = "*,*::before,*::after{transition:none!important}";
const PREPAINT = `try{var t=localStorage.getItem("${STORAGE_KEY}");document.documentElement.classList.toggle("dark",t==="dark"||(t!=="light"&&matchMedia("${MEDIA}").matches))}catch(e){}`;

const listeners = new Set<() => void>();

function stored(): Theme {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === "light" || value === "dark" ? value : "system";
}

function paint() {
  const theme = stored();
  document.documentElement.classList.toggle(
    "dark",
    theme === "dark" || (theme === "system" && matchMedia(MEDIA).matches),
  );
}

function apply() {
  const style = document.createElement("style");
  style.textContent = NO_TRANSITIONS;
  document.head.append(style);
  paint();
  getComputedStyle(document.body);
  setTimeout(() => style.remove());
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setTheme(theme: Theme) {
  if (theme === "system") localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, theme);
  apply();
}

export function useTheme() {
  return useSyncExternalStore(subscribe, stored, (): Theme => "system");
}

function painted() {
  return document.documentElement.classList.contains("dark");
}

export function useDark() {
  return useSyncExternalStore(subscribe, painted, () => false);
}

type ThemeProviderProps = {
  nonce: string | undefined;
  children: ReactNode;
};

export function ThemeProvider({ nonce, children }: ThemeProviderProps) {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script nonce={nonce}>{PREPAINT}</script>;
  });

  useLayoutEffect(paint, []);

  useEffect(() => {
    const media = matchMedia(MEDIA);
    const onMedia = () => {
      if (stored() === "system") apply();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) apply();
    };
    media.addEventListener("change", onMedia);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return children;
}
