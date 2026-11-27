import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  COMPANY,
  telHref,
  whatsappHref,
} from '../../core/config/company.config';
import { TranslatePipe } from '../../core/language/translate.pipe';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, TranslatePipe, SectionHeading],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage {
  private readonly fb = inject(FormBuilder);

  protected readonly company = COMPANY;
  protected readonly tel = telHref();
  protected readonly whatsapp = whatsappHref();
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    const { name, email, message } = this.form.getRawValue();
    const subject = encodeURIComponent(
      `Pro Clean Jordan — ${name}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }

  protected showError(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && control.touched;
  }

  protected errorKey(controlName: 'name' | 'email' | 'message'): string {
    const control = this.form.controls[controlName];
    if (control.hasError('email')) {
      return 'contact.invalidEmail';
    }
    return 'contact.required';
  }
}
