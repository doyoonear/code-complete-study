import type { Status } from "./PaymentsWidget";

export function Filters({
  query,
  setQuery,
  status,
  setStatus,
  onSearch,
}: {
  query: string;
  setQuery: (query: string) => void;
  status: Status;
  setStatus: (status: Status) => void;
  onSearch: () => void;
}) {
  return (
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
      <button onClick={onSearch}>조회</button>
    </div>
  );
}
