import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Palestrante, PalestranteService } from '../services/palestrante';

@Component({
  selector: 'app-palestrantes',
  imports: [],
  templateUrl: './palestrantes.html',
})
export class PalestrantesComponent {
  private palestranteService = inject(PalestranteService);

  palestrantes = toSignal(this.palestranteService.buscarPalestrantes(), {
    initialValue: [] as Palestrante[],
  });
}
