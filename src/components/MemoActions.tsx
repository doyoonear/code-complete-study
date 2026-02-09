import { useState } from "react";

export function MemoActions({
  defaultMemo,
  onSave,
}: {
  defaultMemo: string;
  onSave: () => void;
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
      <button onClick={onSave}>메모 저장</button>
    </>
  );
}
