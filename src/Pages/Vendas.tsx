import React from 'react';
import { useData } from '../Context/DataContext.tsx';
import VendaItem from '../Components/VendaItem.tsx';

const Vendas = () => {
  const { data } = useData();

  if (data == null) return null;
  return (
    <ul>
      {data.map((venda) => {
        return (
          <li key={venda.id}>
            <VendaItem venda={venda} />
          </li>
        );
      })}
    </ul>
  );
};

export default Vendas;
