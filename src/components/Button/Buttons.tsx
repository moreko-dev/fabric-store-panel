import { getCustomButtonCn } from "./ButtonUtils";
import { type ButtonProps } from "./types";

export function CustomButton(props: ButtonProps) {
  const {
    children,
    className,
    variant = "default",
    size = "md",
    fullRounded = false,
    fullWidth = false,
    ...remains
  } = props;
  const customCn = getCustomButtonCn({ variant, fullWidth, fullRounded, size });

  return (
    <button className={`${customCn} ${className}`} {...remains}>
      {children}
    </button>
  );
}
