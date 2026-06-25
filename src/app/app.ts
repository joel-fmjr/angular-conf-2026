import { Component } from '@angular/core';
import { TarefasComponent } from './tarefas/tarefas';

@Component({
  selector: 'app-root',
  imports: [TarefasComponent],
  templateUrl: './app.html',
})
export class App {
}
