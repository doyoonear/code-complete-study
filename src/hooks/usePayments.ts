import { useEffect, useState } from "react";
import { getPayments } from "../api/payment";
import type { Payment } from "../components/Filters";

export function usePayments({
  storeId,
  query,
  status,
  page,
}: {
  storeId: string;
  query: string;
  status: string;
  page: number;
}) {
  const [data, setData] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      setLoading(true);
      try {
        const json = await getPayments({ storeId, query, status, page });
        if (!ignore) {
          setData(json.items ?? []);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [storeId, query, status, page]);

  return { data, setData, loading };
}
