export type ButtonProps = {
  size?: keyof typeof BUTTONS_SIZE_CN;
  variant?: keyof typeof BUTTONS_COLORS_CN;
  fullRounded?: boolean;
  fullWidth?: boolean;
} & React.ComponentProps<"button">;

export const BUTTONS_COLORS_CN = {
  default: `bg-btn-default-bg text-btn-default-text border-btn-default-border hover:bg-btn-default-hover`,
  primary: `bg-btn-primary-bg text-btn-primary-text border-btn-primary-border hover:bg-btn-primary-hover`,
  action: `bg-btn-action-bg text-btn-action-text border-btn-action-border hover:bg-btn-action-hover`,
  danger: `bg-btn-danger-bg text-btn-danger-text border-btn-danger-border hover:bg-btn-danger-hover`,
  warning: `bg-btn-warning-bg text-btn-warning-text border-btn-warning-border hover:bg-btn-warning-hover`,
} as const;

export const BUTTONS_SIZE_CN = {
  sm: `text-sm`,
  md: `text-base`,
  lg: `text-lg`,
} as const;
