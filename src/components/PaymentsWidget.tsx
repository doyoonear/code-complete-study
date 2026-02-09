import { useMemo, useState } from "react";
import { Detail } from "./Detail";
import { List } from "./List";
import { MemoActions } from "./MemoActions";
import { Pagination } from "./Pagination";
import { usePayments } from "../hooks/usePayments";
import { updatePaymentMemo } from "../api/payment";
import { Filters } from "./Filters";

export type Status = "paid" | "refunded" | "failed" | "all";
export type Payment = {
  id: string;
  at: string;
  amount: number;
  status: Status;
  customer?: string;
  memo?: string;
};

export function PaymentsWidget({ storeId }: { storeId: string }) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("all");

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const {
    data: paymentData,
    setData: setPaymentData,
    loading,
  } = usePayments({ storeId, query, status, page });

  const selected = useMemo(
    () => paymentData.find((p) => p.id === selectedId) ?? null,
    [paymentData, selectedId],
  );

  async function saveMemo(selectedId: string, memo: string) {
    if (!selected) return;
    await updatePaymentMemo(selectedId, memo);
    setPaymentData((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, memo } : p)),
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 10 }}>
      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <Filters
          query={query}
          setQuery={setQuery}
          status={status}
          setStatus={setStatus}
          onSearch={() => setPage(1)}
        />
        <List
          payments={paymentData}
          selectedId={selectedId}
          onSelect={setSelectedId}
          loading={loading}
        />
        <Pagination page={page} setPage={setPage} />
      </div>

      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <div style={{ fontWeight: 700 }}>상세</div>
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          <Detail selected={selected} />
          {selected && (
            <MemoActions
              key={selected.id}
              defaultMemo={selected.memo ?? ""}
              onSave={(memo) => saveMemo(selected.id, memo)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
