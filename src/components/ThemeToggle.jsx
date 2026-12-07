import useTheme from "../hooks/useTheme.js";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="navbar__theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label="Modo oscuro"
      aria-pressed={theme === "dark"}
    >
      Modo oscuro
    </button>
  );
}