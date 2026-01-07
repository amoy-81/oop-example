import { useEffect, useState } from "react";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(url);
        const data = (await res.json()) as T;
        if (!cancelled) setState({ data, loading: false, error: null });
      } catch {
        if (!cancelled)
          setState({
            data: null,
            loading: false,
            error: "Something went wrong",
          });
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

// usage example:
type User = { id: number; name: string };

export function UsersList() {
  const { data, loading, error } = useFetch<User[]>(
    "https://api.example.com/users"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {data?.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
