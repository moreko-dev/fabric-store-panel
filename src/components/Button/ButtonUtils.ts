import { BUTTONS_COLORS_CN, BUTTONS_SIZE_CN, type ButtonProps } from "./types";

export function getCustomButtonCn({
  variant = "default",
  fullWidth = false,
  fullRounded = false,
  size = "md",
}: {
  variant?: NonNullable<ButtonProps["variant"]>;
  fullWidth?: boolean;
  fullRounded?: boolean;
  size?: NonNullable<ButtonProps["size"]>;
}) {
  return `cursor-pointer p-2 transition-colors duration-200 disabled:brightness-50 disabled:cursor-not-allowed ${fullWidth ? "w-full" : "w-fit"} ${fullRounded ? "rounded-full" : "rounded"} ${BUTTONS_SIZE_CN[size]} ${BUTTONS_COLORS_CN[variant]}`;
}
