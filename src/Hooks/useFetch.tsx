import { Schema } from 'inu-light';
import React from 'react';

const useFetch = <T,>(
  url: RequestInfo | URL,
  schema: Schema<T>,
  options?: RequestInit,
) => {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  const optionsRef = React.useRef(options);
  const schemaRef = React.useRef(schema);

  React.useEffect(() => {
    optionsRef.current = options;
    schemaRef.current = schema;
  }, [options, schema]);

  React.useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchData = async () => {
      setLoading(true);
      setData(null);
      try {
        const response = await fetch(url, { ...optionsRef.current, signal });
        if (!response.ok) throw new Error(`Erro: ${response.status}`);
        const json = await response.json();
        const validated = schemaRef.current.parse(json);
        if (!validated.success) {
          throw new Error(validated.error);
        }
        if (!signal.aborted && validated.success) setData(validated.value);
      } catch (error) {
        if (!signal.aborted && error instanceof Error) setError(error.message);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    };
    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
