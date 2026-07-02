import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { DetalheIngresso } from './pages/detalhe-ingresso/detalhe-ingresso';
import { NaoEncontrado } from './pages/nao-encontrado/nao-encontrado';
import { PalestrantesComponent } from './palestrantes/palestrantes';
import { TarefasComponent } from './tarefas/tarefas';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Dashboard, title: 'Checkout Angular Conf 2026' },
  {
    path: 'ingresso/:id',
    component: DetalheIngresso,
    title: 'Detalhes do ingresso',
  },
  {
    path: 'tarefas',
    component: TarefasComponent,
    title: 'Tarefas | Angular Conf 2026',
  },
  {
    path: 'palestrantes',
    component: PalestrantesComponent,
    title: 'Palestrantes | Angular Conf 2026',
  },
  { path: '**', component: NaoEncontrado, title: 'Página não encontrada' },
];
