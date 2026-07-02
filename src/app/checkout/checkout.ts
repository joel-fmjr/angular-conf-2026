import { Component, signal } from '@angular/core';
import { TicketItemComponent } from '../ticket-item/ticket-item';

@Component({
  selector: 'app-checkout',
  imports: [TicketItemComponent],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent {
  qtd = signal(1);
  mensagemStatus = signal('Aguardando finalização...');

  atualizarStatusCancelamento(): void {
    this.mensagemStatus.set('O usuário solicitou o cancelamento da compra!');
  }
}
