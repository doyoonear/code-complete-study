import { useState } from "react";

export function MemoActions({
  defaultMemo,
  onSave,
}: {
  defaultMemo: string;
  onSave: (memo: string) => void;
}) {
  const [memo, setMemo] = useState<string>(defaultMemo);
  return (
    <>
      <textarea
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        rows={5}
        style={{ width: "100%" }}
      />
      <button onClick={() => onSave(memo)}>메모 저장</button>
    </>
  );
}
