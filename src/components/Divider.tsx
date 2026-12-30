interface DividerProps {
  direction: "vertical" | "horizontal";
}

const DIR_CN = {
  horizontal: "w-full h-px",
  vertical: "w-px h-full",
};

function Divider({ direction }: DividerProps) {
  return <div className={`${DIR_CN[direction]} bg-border-default my-2`}></div>;
}

export default Divider;
