import { PANELS_CN } from "../../../../constants/UiConstants";
import LogoutButton from "./components/LogoutButton";
import ThemeToggleButton from "./components/ThemeToggleButton";

function PanelHeader() {
  return (
    <header
      className={`${PANELS_CN} col-span-2 flex items-center justify-between gap-2`}
    >
      <div className="select-none">
        <h1 className="text-lg">پارچه‌سرای خوشرو</h1>
        <span className="text-sm text-text-muted">
          پنل مدیریتی پارچه‌سرای خوشرو
        </span>
      </div>

      <div className="flex gap-2 items-center">
        <ThemeToggleButton />
        <LogoutButton />
      </div>
    </header>
  );
}

export default PanelHeader;
