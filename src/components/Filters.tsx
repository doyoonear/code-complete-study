import React, { useEffect, useMemo, useState } from "react";
import { Detail } from "./Detail";
import { List } from "./List";
import { MemoActions } from "./MemoActions";
import { Pagination } from "./Pagination";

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
  const [status, setStatus] = useState<Status>("all");
  const [page, setPage] = useState(1);
  const [paymentData, setPaymentData] = useState<Payment[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [memo, setMemo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(
      `/api/payments?storeId=${storeId}&q=${query}&status=${status}&page=${page}`,
    )
      .then((r) => r.json())
      .then((j) => setPaymentData(j.items ?? []))
      .finally(() => setLoading(false));
  }, [storeId, query, status, page]);

  const selected = useMemo(
    () => paymentData.find((p) => p.id === sel) ?? null,
    [paymentData, sel],
  );

  useEffect(() => setMemo(selected?.memo ?? ""), [selected?.id]);

  async function saveMemo() {
    if (!selected) return;
    await fetch(`/api/payments/${selected.id}/memo`, {
      method: "PUT",
      body: JSON.stringify({ memo }),
    });
    setPaymentData((prev) =>
      prev.map((p) => (p.id === selected.id ? { ...p, memo } : p)),
    );
  }

  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 10 }}
    >
      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <div style={{ display: "flex", gap: 6 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="검색"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
          >
            <option value="all">전체</option>
            <option value="paid">결제</option>
            <option value="refunded">환불</option>
            <option value="failed">실패</option>
          </select>
          <button onClick={() => setPage(1)}>조회</button>
        </div>

        <List
          payments={paymentData}
          selectedId={sel}
          onSelect={setSel}
          loading={loading}
        />

        <Pagination page={page} setPage={setPage} />
      </div>

      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <div style={{ fontWeight: 700 }}>상세</div>
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          <Detail selected={selected} />
          {selected && (
            <MemoActions memo={memo} setMemo={setMemo} onSave={saveMemo} />
          )}
        </div>
      </div>
    </div>
  );
}
