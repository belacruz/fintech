import React, { PropsWithChildren } from 'react';
import useFetch from '../Hooks/useFetch.tsx';
import { Vendas, vendasSchemaValidador } from '../Schemas/ApiSchema.ts';

type IDataContext = {
  loading: boolean;
  error: string | null;
  data: Vendas[] | null;
  inicio: string;
  final: string;
  setInicio: React.Dispatch<React.SetStateAction<string>>;
  setFinal: React.Dispatch<React.SetStateAction<string>>;
};

const DataContext = React.createContext<IDataContext | null>(null);

export const useData = () => {
  const context = React.useContext(DataContext);
  if (!context)
    throw new Error(`Erro: useData precisa estar em DataContextProvider`);
  return context;
};

function getDate(n: number = 0) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = String(date.getFullYear());
  return `${yyyy}-${mm}-${dd}`;
}

getDate();

const DataContextProvider = ({ children }: PropsWithChildren) => {
  const [inicio, setInicio] = React.useState(getDate(14));
  const [final, setFinal] = React.useState(getDate());

  const url = React.useMemo(() => {
    const params = new URLSearchParams();

    if (inicio.trim() !== '') {
      params.append('inicio', inicio.trim());
    }
    if (final.trim() !== '') {
      params.append('final', final.trim());
    }

    const queryString = params.toString();
    return `https://data.origamid.dev/vendas${queryString ? `?${queryString}` : ''}`;
  }, [inicio, final]);

  const { data, loading, error } = useFetch<Vendas[]>(
    url,
    vendasSchemaValidador,
  );


  return (
    <DataContext.Provider
      value={{ data, loading, error, inicio, setInicio, final, setFinal }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContextProvider;
