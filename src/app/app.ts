import { Component } from '@angular/core';
import { CheckoutComponent } from './checkout/checkout';

@Component({
  selector: 'app-root',
  imports: [CheckoutComponent],
  templateUrl: './app.html',
})
export class App {}
