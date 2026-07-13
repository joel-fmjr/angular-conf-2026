import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { LoginComponent } from './login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { DetalheIngresso } from './pages/detalhe-ingresso/detalhe-ingresso';
import { NaoEncontrado } from './pages/nao-encontrado/nao-encontrado';
import { PalestrantesComponent } from './palestrantes/palestrantes';
import { TarefasComponent } from './tarefas/tarefas';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Dashboard, title: 'Checkout Angular Conf 2026' },
  { path: 'login', component: LoginComponent, title: 'Login | Angular Conf 2026' },
  {
    path: 'ingresso/:id',
    component: DetalheIngresso,
    title: 'Detalhes do ingresso',
  },
  {
    path: 'tarefas',
    component: TarefasComponent,
    title: 'Tarefas | Angular Conf 2026',
    canActivate: [authGuard],
  },
  {
    path: 'palestrantes',
    component: PalestrantesComponent,
    title: 'Palestrantes | Angular Conf 2026',
  },
  { path: '**', component: NaoEncontrado, title: 'Página não encontrada' },
];
