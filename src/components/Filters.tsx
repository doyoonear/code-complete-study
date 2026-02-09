import React, { useEffect, useState } from "react";
import { Pagination } from "./Pagination";

type Status = "paid" | "refunded" | "failed" | "all";
type Payment = {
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

        {loading ? <div style={{ marginTop: 8 }}>Loading...</div> : null}

        <div style={{ marginTop: 10 }}>
          {paymentData.map((p: Payment) => (
            <div
              key={p.id}
              onClick={() => setSel(p.id)}
              style={{
                padding: 8,
                borderBottom: "1px solid #eee",
                background: sel === p.id ? "#f5f7ff" : "transparent",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 600 }}>
                {p.customer ?? "—"} · {p.status}
              </div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>
                {p.at} · {Number(p.amount).toLocaleString()}원
              </div>
            </div>
          ))}
        </div>

        <Pagination page={page} setPage={setPage} />
      </div>

      <div style={{ border: "1px solid #ddd", padding: 10 }}>
        <div style={{ fontWeight: 700 }}>상세</div>
      </div>
    </div>
  );
}
