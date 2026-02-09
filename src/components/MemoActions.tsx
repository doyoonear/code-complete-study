import { useEffect, useMemo, useState } from "react";

export function MemoActions({ setData }: any) {
  const [memo, setMemo] = useState("");

  const selected = useMemo(
    () => data.find((p) => p.id === sel) ?? null,
    [data, sel],
  );

  useEffect(() => setMemo(selected?.memo), [selected?.id]);

  async function saveMemo() {
    if (!selected) return;
    await fetch(`/api/payments/${selected.id}/memo`, {
      method: "PUT",
      body: JSON.stringify({ memo }),
    });
    setData((prev) =>
      prev.map((p) => (p.id === selected.id ? { ...p, memo } : p)),
    );
  }

  return (
    <>
      {!selected ? (
        <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
          항목을 선택하세요
        </div>
      ) : (
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          <div style={{ fontSize: 12, opacity: 0.75 }}>
            <div>ID: {selected.id}</div>
            <div>시간: {selected.at}</div>
            <div>금액: {Number(selected.amount).toLocaleString()}원</div>
          </div>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            rows={5}
            style={{ width: "100%" }}
          />
          <button onClick={saveMemo}>메모 저장</button>
        </div>
      )}
    </>
  );
}
