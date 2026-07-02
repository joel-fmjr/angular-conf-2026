import { Component } from '@angular/core';
import { CheckoutComponent } from '../../checkout/checkout';

@Component({
  selector: 'app-dashboard',
  imports: [CheckoutComponent],
  templateUrl: './dashboard.html',
})
export class Dashboard {}
