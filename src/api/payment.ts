import type { Status } from "../components/PaymentsWidget";

export const getPayments = async ({
  storeId,
  query,
  status,
  page,
}: {
  storeId: string;
  query: string;
  status: Status;
  page: number;
}) => {
  const res = await fetch(
    `/api/payments?storeId=${storeId}&q=${query}&status=${status}&page=${page}`,
  );
  return res.json();
};

export const getPaymentsMemo = async (paymentId: string) => {
  const res = await fetch(`/api/payments/${paymentId}/memo`);
  return res.json();
};

export const updatePaymentMemo = async (paymentId: string, memo: string) => {
  const res = await fetch(`/api/payments/${paymentId}/memo`, {
    method: "PUT",
    body: JSON.stringify({ memo }),
  });

  return res.json();
};
