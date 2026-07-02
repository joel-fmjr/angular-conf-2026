import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';

export interface Palestrante {
  id: number;
  nome: string;
  cargo: string;
  empresa: string;
  foto: string;
  bio: string;
  temaPalestra: string;
  trilha: string;
  nivel: string;
  dia: number;
  horario: string;
}

@Injectable({
  providedIn: 'root',
})
export class PalestranteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api/palestrantes';

  buscarPalestrantes(): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(this.apiUrl).pipe(
      tap((palestrantes) =>
        console.log(`${palestrantes.length} palestrantes recebidos da API.`),
      ),
      map((palestrantes) =>
        palestrantes.filter((palestrante) => palestrante.empresa === 'Nubank'),
      ),
      catchError(() => of([])),
    );
  }
}
