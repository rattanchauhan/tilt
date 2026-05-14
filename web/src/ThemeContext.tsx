import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import styled from "styled-components"
import { Color, FontSize, mixinResetButtonStyle, SizeUnit } from "./style-helpers"

const STORAGE_KEY = "tilt-theme"

export type Theme = "dark" | "light"

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  isDark: boolean
}

const themeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  isDark: true,
})

export function useTheme(): ThemeContextValue {
  return useContext(themeContext)
}

function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === "dark" || stored === "light") return stored
  } catch {
    // localStorage may be unavailable
  }
  return "dark"
}

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("theme-light", theme === "light")
  document.documentElement.classList.toggle("theme-dark", theme === "dark")
}

export function ThemeProvider(props: PropsWithChildren<{}>) {
  const [theme, setTheme] = useState<Theme>(loadTheme)

  // Apply theme class on mount and on change
  useEffect(() => {
    applyThemeClass(theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }, [])

  const value = useMemo(
    () => ({ theme, toggleTheme, isDark: theme === "dark" }),
    [theme, toggleTheme]
  )

  return (
    <themeContext.Provider value={value}>{props.children}</themeContext.Provider>
  )
}

export const ThemeButton = styled.button`
  ${mixinResetButtonStyle};
  color: ${Color.blue};
  font-size: 20px;
  line-height: 1;
  padding: ${SizeUnit(0.5)};
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: color 0.3s ease;

  &:hover {
    color: ${Color.blueLight};
  }
`
