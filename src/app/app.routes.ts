import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { DetalheIngresso } from './pages/detalhe-ingresso/detalhe-ingresso';
import { NaoEncontrado } from './pages/nao-encontrado/nao-encontrado';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Dashboard, title: 'Checkout Angular Conf 2026' },
  {
    path: 'ingresso/:id',
    component: DetalheIngresso,
    title: 'Detalhes do ingresso',
  },
  { path: '**', component: NaoEncontrado, title: 'Página não encontrada' },
];
