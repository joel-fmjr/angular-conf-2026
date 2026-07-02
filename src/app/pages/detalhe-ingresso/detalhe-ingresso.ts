import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ingressos } from '../../data/ingressos';

@Component({
  selector: 'app-detalhe-ingresso',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './detalhe-ingresso.html',
})
export class DetalheIngresso {
  id = input.required<string>();

  ingresso = computed(() =>
    ingressos.find((ingresso) => ingresso.id === Number(this.id())),
  );
}
