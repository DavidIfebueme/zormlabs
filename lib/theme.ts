export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "zormlabs-theme";

export const THEME_COLORS: Record<Theme, string> = {
  light: "#fffefc",
  dark: "#11120f",
};

export const THEME_INIT_SCRIPT = `(function(){try{var k="${THEME_STORAGE_KEY}";document.documentElement.classList.add("has-reveal");var saved=window.localStorage.getItem(k);var theme=saved==="dark"||saved==="light"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(_){document.documentElement.dataset.theme="light";}})();`;
