function getInitialThemeMode() {
  const persistedThemePreference = window.localStorage.getItem("theme-mode");
  const hasPersistedPreference = typeof persistedThemePreference === "string";

  // If the user has explicitly chosen light or dark,
  // let's use it. Otherwise, this value will be null.
  if (hasPersistedPreference) {
    return persistedThemePreference;
  }
  // If they haven't been explicit, let's check the media
  // query
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const hasMediaQueryPreference = typeof mql.matches === "boolean";
  if (hasMediaQueryPreference) {
    return mql.matches ? "dark" : "light";
  }
  // If they are using a browser/OS that doesn't support
  // color themes, let's default to 'light'.
  return "light";
}

function getInitialColor() {
  const persistedThemeColor = window.localStorage.getItem("theme-color");
  const hasPersistedColor = typeof persistedThemeColor === "string";

  if (hasPersistedColor) {
    return persistedThemeColor;
  }
  return "#E06901";
}

const mode = getInitialThemeMode();
const color = getInitialColor();
const root = document.documentElement;
root.classList.add(`mode-${mode}`);
root.style.setProperty("--theme-color", color);
