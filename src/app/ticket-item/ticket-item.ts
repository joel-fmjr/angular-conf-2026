import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-ticket-item',
  imports: [],
  templateUrl: './ticket-item.html',
  styleUrl: './ticket-item.css',
})
export class TicketItemComponent {
  evento = input.required<string>();
  qtd = model(1);
  solicitouCancelamento = output<void>();

  aumentarQuantidade(): void {
    this.qtd.update((quantidadeAtual) => quantidadeAtual + 1);
  }

  diminuirQuantidade(): void {
    this.qtd.update((quantidadeAtual) =>
      quantidadeAtual > 1 ? quantidadeAtual - 1 : 1,
    );
  }

  solicitarCancelamento(): void {
    this.solicitouCancelamento.emit();
  }

  buscarCupom(event: Event): void {
    const campoCupom = event.target as HTMLInputElement | null;
    const valorCupom = campoCupom?.value ?? '';

    alert(`Buscando cupom: ${valorCupom}`);
  }
}
