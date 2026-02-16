import { inu, ShapeToType } from 'inu-light';

const vendasSchema = {
  id: inu.string(),
  nome: inu.string(),
  preco: inu.number(),
  status: inu.union([
    inu.literal('processando'),
    inu.literal('pago'),
    inu.literal('falha'),
  ]),
  pagamento: inu.union([
    inu.literal('boleto'),
    inu.literal('pix'),
    inu.literal('cartao'),
  ]),
  parcelas: inu.number().nullable(),
  data: inu.string(),
};

export const vendasSchemaValidador = inu.array(inu.object(vendasSchema));

export type Vendas = ShapeToType<typeof vendasSchema>;
