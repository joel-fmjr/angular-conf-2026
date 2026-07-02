export type TipoIngresso = 'VIP' | 'STANDARD' | 'MEIA';

export type Ingresso = {
  id: number;
  nome: string;
  tipo: TipoIngresso;
  data: Date;
  preco: number;
  descricao: string;
  quantidade: number;
  lotePercentual: number;
};

export const ingressos: Ingresso[] = [
  {
    id: 1,
    nome: 'Angular Conf 2026 VIP',
    tipo: 'VIP',
    data: new Date('2026-11-10'),
    preco: 900,
    descricao:
      'Acesso prioritario, kit exclusivo, area premium, networking com palestrantes e entrada em todas as trilhas do evento.',
    quantidade: 1,
    lotePercentual: 15,
  },
  {
    id: 2,
    nome: 'Angular Conf 2026 Standard',
    tipo: 'STANDARD',
    data: new Date('2026-11-11'),
    preco: 450,
    descricao:
      'Acesso ao evento principal, palestras tecnicas, area de expositores e certificado de participacao.',
    quantidade: 1,
    lotePercentual: 65,
  },
  {
    id: 3,
    nome: 'Angular Conf 2026 Meia-Entrada',
    tipo: 'MEIA',
    data: new Date('2026-11-11'),
    preco: 225,
    descricao:
      'Beneficio estudantil com acesso ao evento, conteudo completo do dia e necessidade de comprovacao valida na entrada.',
    quantidade: 1,
    lotePercentual: 40,
  },
];
