import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface Usuario {
  id: number;
  nomeCompleto: string;
  email: string;
  perfil: string;
}

interface LoginResponse {
  token: string;
  usuario: Usuario;
}

const CHAVE_TOKEN = 'auth_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api/auth/login';

  private token = signal<string | null>(localStorage.getItem(CHAVE_TOKEN));

  estaAutenticado = computed(() => this.token() !== null);

  login(email: string, senha: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, { email, senha }).pipe(
      tap((resposta) => {
        localStorage.setItem(CHAVE_TOKEN, resposta.token);
        this.token.set(resposta.token);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(CHAVE_TOKEN);
    this.token.set(null);
  }
}
