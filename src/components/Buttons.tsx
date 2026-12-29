type ButtonProps = {
  size?: keyof typeof BUTTONS_SIZE_CN;
  variant?: keyof typeof BUTTONS_COLORS_CN;
  fullRounded?: boolean;
  fullWidth?: boolean;
} & React.ComponentProps<"button">;

const BUTTONS_COLORS_CN = {
  default: `bg-btn-default-bg text-btn-default-text border-btn-default-border hover:bg-btn-default-hover`,
  primary: `bg-btn-primary-bg text-btn-primary-text border-btn-primary-border hover:bg-btn-primary-hover`,
  action: `bg-btn-action-bg text-btn-action-text border-btn-action-border hover:bg-btn-action-hover`,
  danger: `bg-btn-danger-bg text-btn-danger-text border-btn-danger-border hover:bg-btn-danger-hover`,
  warning: `bg-btn-warning-bg text-btn-warning-text border-btn-warning-border hover:bg-btn-warning-hover`,
};

const BUTTONS_SIZE_CN = {
  sm: `text-sm`,
  md: `text-base`,
  lg: `text-lg`,
};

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
  return (
    <button
      className={`cursor-pointer p-2 transition-colors duration-200 ${fullWidth ? "w-full" : "w-auto"} ${fullRounded ? "rounded-full" : "rounded"} ${BUTTONS_SIZE_CN[size]} ${BUTTONS_COLORS_CN[variant]} ${className}`}
      {...remains}
    >
      {children}
    </button>
  );
}
