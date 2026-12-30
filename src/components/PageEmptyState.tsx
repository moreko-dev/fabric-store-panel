import type React from "react";

interface PageEmptyStateProps {
  title: string;
  desc: string;
  action: React.ReactNode;
  actionCn?: string;
}

function PageEmptyState({
  title,
  desc,
  action,
  actionCn,
}: PageEmptyStateProps) {
  return (
    <div className="flex flex-col gap-2 items-center px-4 py-8 border border-dashed border-border-focus/50 rounded">
      <h3 className="text-xl">{title}</h3>
      <p className="text-sm text-text-secondary">{desc}</p>
      <div className={`mt-4 ${actionCn}`}>{action}</div>
    </div>
  );
}

export default PageEmptyState;
