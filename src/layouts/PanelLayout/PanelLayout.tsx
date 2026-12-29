import PanelContent from "./components/PanelContent/PanelContent";
import PanelHeader from "./components/PanelHeader/PanelHeader";
import PanelSidebar from "./components/PanelSidebar/PanelSidebar";

function PanelLayout() {
  return (
    <div className="w-full h-dvh p-2 grid grid-cols-[250px_1fr] grid-rows-[auto_1fr] gap-2">
      <PanelHeader />
      <PanelSidebar />
      <PanelContent />
    </div>
  );
}

export default PanelLayout;
