import { Outlet } from "react-router";
import { PANELS_CN } from "../../../../constants/UiConstants";

function PanelContent() {
  return (
    <main className={`${PANELS_CN}`}>
      <Outlet />
    </main>
  );
}

export default PanelContent;
