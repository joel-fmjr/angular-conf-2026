import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../card/card';
import { Ingresso, ingressos as ingressosIniciais } from '../data/ingressos';
import { ResumoPipe } from '../resumo.pipe';

@Component({
  selector: 'app-checkout',
  imports: [CardComponent, DatePipe, CurrencyPipe, ResumoPipe, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent {
  ingressos = signal<Ingresso[]>(ingressosIniciais);

  quantidadeTotal = computed(() =>
    this.ingressos().reduce((total, ingresso) => total + ingresso.quantidade, 0),
  );

  aumentarQuantidade(id: number): void {
    this.ingressos.update((lista) =>
      lista.map((ingresso) =>
        ingresso.id === id
          ? { ...ingresso, quantidade: ingresso.quantidade + 1 }
          : ingresso,
      ),
    );
  }

  diminuirQuantidade(id: number): void {
    this.ingressos.update((lista) =>
      lista.map((ingresso) =>
        ingresso.id === id
          ? { ...ingresso, quantidade: Math.max(0, ingresso.quantidade - 1) }
          : ingresso,
      ),
    );
  }
}
