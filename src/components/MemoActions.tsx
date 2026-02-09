export function MemoActions({
  memo,
  setMemo,
  onSave,
}: {
  memo: string;
  setMemo: (value: string) => void;
  onSave: () => void;
}) {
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
