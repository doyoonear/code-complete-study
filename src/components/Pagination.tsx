import type { Dispatch, SetStateAction } from "react";

export function Pagination({
  page,
  setPage,
}: {
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 10,
      }}
    >
      <button
        disabled={page <= 1}
        onClick={() => setPage((p: number) => Math.max(1, p - 1))}
      >
        이전
      </button>
      <div style={{ fontSize: 12, opacity: 0.7 }}>page {page}</div>
      <button onClick={() => setPage((p) => p + 1)}>다음</button>
    </div>
  );
}
