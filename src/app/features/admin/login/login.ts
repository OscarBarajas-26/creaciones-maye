import { Location } from '@angular/common';
import { afterNextRender, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-admin-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute).snapshot;
  private readonly location = inject(Location);
  private readonly builder = inject(NonNullableFormBuilder);
  private invitedUser = '';
  readonly reset = this.route.data['reset'] === true ||
    new URLSearchParams(this.route.fragment ?? '').get('type') === 'recovery';
  readonly activate = this.reset || this.route.data['activate'] === true;
  readonly title = this.reset ? 'Cambiar contraseña' : this.activate ? 'Activa tu cuenta' : 'Administración';
  readonly checking = signal(true);
  readonly submitting = signal(false);
  readonly error = signal('');
  readonly linkRequested = signal(false);
  readonly form = this.builder.group({
    email: ['', this.activate ? [] : [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmation: ['', this.activate ? [Validators.required] : []],
  });

  constructor() {
    inject(SeoService).update(
      this.title, 'Acceso al panel administrativo.', this.location.path().split(/[?#]/)[0], true,
    );
    afterNextRender(() => void this.initialize());
  }

  get ready(): boolean {
    return !this.activate || Boolean(this.invitedUser);
  }

  private async initialize(): Promise<void> {
    try {
      if (this.activate) {
        const fragment = this.route.fragment ?? '';
        this.location.replaceState(this.reset ? '/admin/cambiar-contrasena' : '/admin/activar');
        this.invitedUser = await this.auth.openPasswordSession(fragment);
      } else if (await this.auth.hasSession()) {
        await this.openPanel();
      }
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'No pudimos validar la sesión.');
    } finally {
      this.checking.set(false);
    }
  }

  async submit(): Promise<void> {
    if (this.checking() || this.submitting() || !this.ready) return;
    this.error.set('');
    this.linkRequested.set(false);
    const { email, password, confirmation } = this.form.getRawValue();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set(this.activate ? 'Completa ambos campos con al menos 8 caracteres.'
        : 'Escribe un correo válido y una contraseña de al menos 8 caracteres.');
      return;
    }
    if (this.activate && password !== confirmation) {
      this.error.set('Las contraseñas no coinciden.');
      return;
    }
    this.submitting.set(true);
    try {
      if (this.activate) {
        await this.auth.setPassword(this.invitedUser, password);
      } else {
        await this.auth.signIn(email, password);
      }
      this.form.reset();
      await this.openPanel();
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'No pudimos completar el acceso.');
    } finally {
      this.submitting.set(false);
    }
  }

  async requestPasswordLink(): Promise<void> {
    if (this.submitting() || this.activate) return;
    const email = this.form.controls.email;
    this.error.set('');
    if (email.invalid) {
      email.markAsTouched();
      this.error.set('Escribe tu correo para solicitar un enlace.');
      return;
    }
    this.submitting.set(true);
    try {
      await this.auth.requestPasswordLink(email.value, location.origin);
      this.linkRequested.set(true);
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'No pudimos solicitar el enlace.');
    } finally {
      this.submitting.set(false);
    }
  }

  private openPanel(): Promise<boolean> {
    const path = this.route.queryParamMap.get('volver') ?? '';
    const target = /^\/admin\/(productos|categorias|multimedia|cotizaciones|configuracion|paginas)$/.test(path)
      ? path : '/admin';
    return this.router.navigateByUrl(target, { replaceUrl: true });
  }
}
