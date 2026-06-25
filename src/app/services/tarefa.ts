import { Injectable } from '@angular/core';

export interface TarefaItem {
  id: number;
  titulo: string;
}

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private tarefas: TarefaItem[] = [
    { id: 1, titulo: 'Confirmar buffet' },
    { id: 2, titulo: 'Imprimir crachás' },
  ];

  private proximoId = 3;

  getTarefas(): TarefaItem[] {
    return [...this.tarefas];
  }

  adicionarTarefa(titulo: string): void {
    const tituloTratado = titulo.trim();

    if (!tituloTratado) {
      return;
    }

    this.tarefas.push({
      id: this.proximoId,
      titulo: tituloTratado,
    });

    this.proximoId++;
  }
}
