import { LuMoon, LuSun } from "react-icons/lu";
import useTheme from "../../../../../app/providers/Theme/useTheme";
import { CustomButton } from "../../../../../components/Button/Buttons";

function ThemeToggleButton() {
  const { theme, toggle } = useTheme();
  return (
    <CustomButton variant="primary" onClick={toggle}>
      {theme === "dark" ? <LuSun /> : <LuMoon />}
    </CustomButton>
  );
}

export default ThemeToggleButton;
