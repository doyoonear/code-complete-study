import type { Payment } from "./PaymentsWidget";

export function Detail({ selected }: { selected: Payment | null }) {
  if (!selected) {
    return (
      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
        항목을 선택하세요
      </div>
    );
  }

  return (
    <div style={{ fontSize: 12, opacity: 0.75 }}>
      <div>ID: {selected.id}</div>
      <div>시간: {selected.at}</div>
      <div>금액: {Number(selected.amount).toLocaleString()}원</div>
    </div>
  );
}
