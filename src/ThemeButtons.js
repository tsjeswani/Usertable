// ThemeButtons.js
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeButtons() {
  const { setLightTheme, setDarkTheme } = useContext(ThemeContext);

  return (
    <div>
      <button onClick={setLightTheme}>Light Theme</button>
      <button onClick={setDarkTheme} style={{ marginLeft: "10px" }}>
        Dark Theme
      </button>
    </div>
  );
}

export default ThemeButtons;
