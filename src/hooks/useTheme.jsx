import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemContext";

export const useTheme = () => {
  const context = useContext(ThemeContext)
  
  // when out of scope ThemeContext provider wrapped
  if(context === undefined) {
    throw new Error("useTheme() muse be used inside a themeProvider")
  }

  return context
}