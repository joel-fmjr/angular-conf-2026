import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Palestrante, PalestranteService } from '../services/palestrante';

@Component({
  selector: 'app-palestrantes',
  imports: [],
  templateUrl: './palestrantes.html',
})
export class PalestrantesComponent implements OnInit {
  private palestranteService = inject(PalestranteService);
  private destroyRef = inject(DestroyRef);

  palestrantes = signal<Palestrante[]>([]);

  ngOnInit(): void {
    this.palestranteService
      .buscarPalestrantes()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((palestrantes) => {
        this.palestrantes.set(palestrantes);
      });
  }
}
