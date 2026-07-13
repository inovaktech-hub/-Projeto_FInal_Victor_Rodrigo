/*
K-TECH STARTUP - PROPRIETARY AND CONFIDENTIAL
PROJETO: JUNTÔ
Copyright (c) 2026 Victor Rodrigo dos Santos Ribeiro / K-Tech.
Todos os direitos reservados.

AVISO LEGAL PARA AVALIAÇÃO ACADÊMICA (SENAI):
Este código-fonte referente ao projeto "Juntô" é disponibilizado estritamente para fins de 
avaliação técnica e acadêmica pelo corpo docente/avaliadores do SENAI.

É expressamente proibida a cópia, clonagem, extração de código, modificação, distribuição, 
uso comercial ou reprodução total ou parcial desta interface, lógica ou arquitetura sem a 
autorização prévia e por escrito do inventor (Victor Rodrigo dos Santos Ribeiro) e da K-Tech.
*/

import { Component, EventEmitter, Input, OnInit, Output, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideAngularModule, X, Eye, EyeOff } from 'lucide-angular';
import { BrandLogoComponent } from '../../../shared/components/brand-logo/brand-logo.component';
import { JuntooCheckboxComponent } from '../../../shared/components/juntoo-checkbox/juntoo-checkbox.component';
import { AuthService } from '../../../core/services/auth.service';

export type AuthMode = 'login' | 'signup';

/**
 * Modal único de acesso, com duas abas: Entrar e Cadastrar-se.
 * O aceite da LGPD é um checkbox obrigatório — sem ele, o botão
 * de envio permanece bloqueado, como nos sites que pedem consentimento.
 */
@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, BrandLogoComponent, JuntooCheckboxComponent],
  templateUrl: './auth-modal.component.html',
  styleUrl: './auth-modal.component.scss'
})
export class AuthModalComponent implements OnInit {
  /** Aba em que o modal abre: veio do botão "Entrar" ou "Cadastrar-se". */
  @Input() startMode: AuthMode = 'login';

  @Output() closed = new EventEmitter<void>();
  @Output() authenticated = new EventEmitter<void>();

  readonly icons = { X, Eye, EyeOff };

  readonly mode = signal<AuthMode>('login');
  readonly showPassword = signal(false);

  readonly isSignUp = computed(() => this.mode() === 'signup');

  readonly form = this.fb.nonNullable.group({
    name: [''],
    identifier: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [false],
    lgpdAccepted: [false, Validators.requiredTrue]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.switchMode(this.startMode);
  }

  get lgpdAccepted(): boolean {
    return this.form.controls.lgpdAccepted.value;
  }

  /** Nome só é obrigatório no cadastro. */
  switchMode(mode: AuthMode): void {
    this.mode.set(mode);
    const nameControl = this.form.controls.name;
    nameControl.setValidators(mode === 'signup' ? [Validators.required] : []);
    nameControl.updateValueAndValidity();
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  setLgpd(value: boolean): void {
    this.form.controls.lgpdAccepted.setValue(value);
  }

  setRemember(value: boolean): void {
    this.form.controls.remember.setValue(value);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, identifier } = this.form.getRawValue();

    if (this.isSignUp()) {
      this.auth.signUp(name, identifier);
    } else {
      this.auth.login(identifier);
    }

    this.authenticated.emit();
  }
}
