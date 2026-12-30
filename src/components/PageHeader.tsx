import type { IconType } from "react-icons";
import { Link } from "react-router";
import { getCustomButtonCn } from "./Button/ButtonUtils";

interface PageHeaderProps {
  title: string;
  desc?: string;
  defaultAction?: {
    to: string;
    label: string;
    Icon: IconType;
  };
  customAction?: React.ReactNode;
}

function PageHeader({
  title,
  desc,
  defaultAction,
  customAction,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl text-text-accent">{title}</h2>
        {desc && <p className="text-sm text-text-secondary">{desc}</p>}
      </div>
      {(defaultAction || customAction) && (
        <div className="shrink-0">
          {defaultAction ? (
            <PageHeaderDefaultAction {...defaultAction} />
          ) : (
            customAction && customAction
          )}
        </div>
      )}
    </div>
  );
}

function PageHeaderDefaultAction({
  to,
  label,
  Icon,
}: NonNullable<PageHeaderProps["defaultAction"]>) {
  const linkCn = getCustomButtonCn({ variant: "primary", size: "sm" });

  return (
    <Link to={to} className={`${linkCn} flex gap-2 items-center`}>
      <Icon />
      {label}
    </Link>
  );
}

export default PageHeader;
