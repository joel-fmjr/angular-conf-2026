import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  erro = signal('');

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  entrar(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.erro.set('');
    const { email, senha } = this.loginForm.getRawValue();

    this.authService.login(email, senha).subscribe({
      next: () => this.router.navigateByUrl('/tarefas'),
      error: () => this.erro.set('E-mail ou senha inválidos.'),
    });
  }
}
