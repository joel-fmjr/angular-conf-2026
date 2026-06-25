import {
  AfterViewInit,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TarefaItem, TarefaService } from '../services/tarefa';

@Component({
  selector: 'app-tarefas',
  imports: [ReactiveFormsModule],
  templateUrl: './tarefas.html',
})
export class TarefasComponent implements OnInit, AfterViewInit {
  private fb = inject(FormBuilder);
  private tarefaService = inject(TarefaService);
  private destroyRef = inject(DestroyRef);

  tarefas: TarefaItem[] = [];

  tarefaForm = this.fb.nonNullable.group({
    titulo: ['', Validators.required],
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      console.log('TarefasComponent destruído.');
    });
  }

  ngOnInit(): void {
    this.tarefas = this.tarefaService.getTarefas();
  }

  ngAfterViewInit(): void {
    console.log('TarefasComponent renderizado.');
  }

  adicionarTarefa(): void {
    if (this.tarefaForm.invalid) {
      return;
    }

    const titulo = this.tarefaForm.controls.titulo.value;

    this.tarefaService.adicionarTarefa(titulo);
    this.tarefas = this.tarefaService.getTarefas();
    this.tarefaForm.reset();
  }
}
