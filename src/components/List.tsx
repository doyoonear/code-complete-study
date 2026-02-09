import type { Payment } from "./PaymentsWidget";

export function List({
  payments,
  selectedId,
  onSelect,
  loading,
}: {
  payments: Payment[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  loading: boolean;
}) {
  if (loading) {
    return <div style={{ marginTop: 8 }}>Loading...</div>;
  }

  return (
    <div style={{ marginTop: 10 }}>
      {payments.map((p) => (
        <div
          key={p.id}
          onClick={() => onSelect(p.id)}
          style={{
            padding: 8,
            borderBottom: "1px solid #eee",
            background: selectedId === p.id ? "#f5f7ff" : "transparent",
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
  );
}
