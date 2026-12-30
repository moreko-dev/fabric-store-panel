export interface TableColumnsType<T> {
  key: keyof T;
  value: string;
}

interface TableProps<T> {
  columns: TableColumnsType<T>[];
  data: T[];
  rowKey: keyof T;
}

function PageTable<T>({ columns, data, rowKey }: TableProps<T>) {
  return (
    <div className="w-full">
      <table className="w-full border-collapse border border-border-default">
        <thead className="border-b border-border-default bg-bg-muted">
          <tr className="divide-x divide-border-default">
            {columns.map((col) => (
              <th className="whitespace-nowrap px-4 py-2 text-start text-text-secondary">
                {col.value}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-border-subtle">
          {data.map((row) => (
            <tr
              key={row[rowKey] as string}
              className="divide-x divide-border-default transition-colors duration-200 hover:bg-bg-muted"
            >
              {columns.map((col) => (
                <td
                  key={`${col.key as string}__${row[rowKey]}`}
                  className="whitespace-nowrap px-4 py-1 text-start text-text-primary"
                >
                  {row[col.key] as string}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PageTable;
