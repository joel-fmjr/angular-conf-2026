import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CardComponent } from '../card/card';
import { ResumoPipe } from '../resumo.pipe';

type TipoIngresso = 'VIP' | 'STANDARD' | 'MEIA';

type Ingresso = {
  id: number;
  nome: string;
  tipo: TipoIngresso;
  data: Date;
  preco: number;
  descricao: string;
};

@Component({
  selector: 'app-checkout',
  imports: [CardComponent, DatePipe, CurrencyPipe, ResumoPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent {
  ingressos = signal<Ingresso[]>([
    {
      id: 1,
      nome: 'Angular Conf 2026 VIP',
      tipo: 'VIP',
      data: new Date('2026-11-10'),
      preco: 900,
      descricao:
        'Acesso prioritario, kit exclusivo, area premium, networking com palestrantes e entrada em todas as trilhas do evento.',
    },
    {
      id: 2,
      nome: 'Angular Conf 2026 Standard',
      tipo: 'STANDARD',
      data: new Date('2026-11-11'),
      preco: 450,
      descricao:
        'Acesso ao evento principal, palestras tecnicas, area de expositores e certificado de participacao.',
    },
    {
      id: 3,
      nome: 'Angular Conf 2026 Meia-Entrada',
      tipo: 'MEIA',
      data: new Date('2026-11-11'),
      preco: 225,
      descricao:
        'Beneficio estudantil com acesso ao evento, conteudo completo do dia e necessidade de comprovacao valida na entrada.',
    },
  ]);
}
