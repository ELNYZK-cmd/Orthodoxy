import { useEffect, useState } from 'react';

export interface AsyncState<T> { data: T | null; error: boolean; loading: boolean }

export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: false, loading: true });
  useEffect(() => {
    let alive = true;
    setState({ data: null, error: false, loading: true });
    fn().then(
      (data) => alive && setState({ data, error: false, loading: false }),
      () => alive && setState({ data: null, error: true, loading: false }),
    );
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
