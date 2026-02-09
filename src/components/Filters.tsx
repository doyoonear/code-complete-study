import { useMemo, useState } from "react";
import { Detail } from "./Detail";
import { List } from "./List";
import { MemoActions } from "./MemoActions";
import { Pagination } from "./Pagination";
import { usePayments } from "../hooks/usePayments";
import { updatePaymentMemo } from "../api/payment";

type Status = "paid" | "refunded" | "failed" | "all";
export type Payment = {
  id: string;
  at: string;
  amount: number;
  status: Status;
  customer?: string;
  memo?: string;
};

export function PaymentsWidget({ storeId }: { storeId: string }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all" satisfies Status);
  const [page, setPage] = useState(1);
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
    await updatePaymentMemo(selectedId, memo);
    setPaymentData((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, memo } : p)),
    );
  }

  const onSaveMemo = () => {
    if (!selected) return;
    saveMemo(selected.id, selected.memo ?? "");
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 10 }}>
      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <div style={{ display: "flex", gap: 6 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="검색"
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">전체</option>
            <option value="paid">결제</option>
            <option value="refunded">환불</option>
            <option value="failed">실패</option>
          </select>
          <button onClick={() => setPage(1)}>조회</button>
        </div>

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
              onSave={onSaveMemo}
            />
          )}
        </div>
      </div>
    </div>
  );
}
