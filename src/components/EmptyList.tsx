interface EmptyListProps {
  content: string;
}

function EmptyList({ content }: EmptyListProps) {
  return (
    <div className="text-center my-4">
      <span className="text-sm text-center text-text-muted">{content}</span>
    </div>
  );
}

export default EmptyList;
