import { createContext, createSignal, onMount, ParentComponent, useContext } from "solid-js";
import { isServer } from "solid-js/web";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: () => Theme;
  toggle: () => void;
  isDark: () => boolean;
}

const ThemeContext = createContext<ThemeContextType>();

export const ThemeProvider: ParentComponent = (props) => {
  const [theme, setTheme] = createSignal<Theme>("light");

  onMount(() => {
    if (isServer) return;
    
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const initialTheme = stored === "dark" || stored === "light" 
      ? stored 
      : prefersDark ? "dark" : "light";
    
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  });

  const toggle = () => {
    if (isServer) return;
    
    const newTheme = theme() === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const isDark = () => theme() === "dark";

  return (
    <ThemeContext.Provider value={{ theme, toggle, isDark }}>
      {props.children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
