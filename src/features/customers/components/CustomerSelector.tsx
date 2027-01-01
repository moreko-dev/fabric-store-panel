import { useState } from "react";
import EmptyList from "../../../components/EmptyList";
import { FormInput } from "../../../components/Form/Form";

function CustomerSelector() {
  const [search, setSearch] = useState("");
  const [referredBy, setReferredBy] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <FormInput
        labelKey="search"
        placeholder="جستجو بین مشتریان..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {!referredBy && (
        <EmptyList content="مشتری‌ای به عنوان معرف انتخاب نشده است!" />
      )}
    </div>
  );
}

export default CustomerSelector;
