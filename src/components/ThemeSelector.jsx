import { useTheme } from "../hooks/useTheme";
import "./ThemeSelector.css";
import modeIcon from "../assets/sun.svg";

const themeColors = ["#58249c", "#249c6b", "#b70233"];

export default function ThemeSelector() {
  const { changeColor, mode, changeMode } = useTheme();

  return (
    <>
      <div className="theme-selector">
        <div className="mode-toggle">
          <img
            src={modeIcon}
            alt=""
            onClick={() => {
              changeMode(mode === "dark" ? "light" : "dark");
              console.log(mode);
            }}
            style={{ filter: mode === "light" ? "invert(100%)" : "invert(20%)" }}
          />
        </div>
        <div className="theme-buttons">
          {themeColors.map((color) => (
            <div key={color} style={{ background: color }} onClick={() => changeColor(color)} />
          ))}
        </div>
      </div>
    </>
  );
}
