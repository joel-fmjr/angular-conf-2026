import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Palestrante, PalestranteService } from '../services/palestrante';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
} from 'rxjs';

@Component({
  selector: 'app-palestrantes',
  imports: [],
  templateUrl: './palestrantes.html',
})
export class PalestrantesComponent {
  private palestranteService = inject(PalestranteService);

  termoBusca = signal('');

  palestrantes = toSignal(
    toObservable(this.termoBusca).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((termo) =>
        this.palestranteService.buscarPalestrantesPorNome(termo),
      ),
    ),
    {
      initialValue: [] as Palestrante[],
    },
  );

  atualizarBusca(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    this.termoBusca.set(input?.value ?? '');
  }
}
