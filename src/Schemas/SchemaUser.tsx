import { inu, ShapeToType } from 'inu-light';

const SchemaUser = {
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
};

export const userValidador = inu.object(SchemaUser);

export type User = ShapeToType<typeof SchemaUser>;
