import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { QuoteListService } from '../../../core/services/quote-list.service';
import { QuoteService } from '../../../core/services/quote.service';

@Component({
  selector: 'app-quotes',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './quotes.html',
  styleUrl: './quotes.scss'
})
export class Quotes {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly quoteList = inject(QuoteListService);
  private readonly quoteService = inject(QuoteService);
  readonly form = this.formBuilder.group({
    customerName: ['', [Validators.required, Validators.minLength(2)]],
    customerPhone: ['', [Validators.required, Validators.minLength(7)]],
    customerEmail: ['', [Validators.email]],
    city: ['', [Validators.required]],
    desiredDeliveryDate: [''],
    notes: [''],
    consent: [false, [Validators.requiredTrue]]
  });
  submitted = false;
  submitting = false;
  confirmationReference = '';
  errorMessage = '';

  async submit(): Promise<void> {
    this.submitted = true;
    this.errorMessage = '';
    if (this.form.invalid || !this.quoteList.items().length) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    try {
      const result = await this.quoteService.create({ ...this.form.getRawValue(), items: this.quoteList.items() });
      this.confirmationReference = result.referenceCode;
      this.quoteList.clear();
      this.form.reset({ customerName: '', customerPhone: '', customerEmail: '', city: '', desiredDeliveryDate: '', notes: '', consent: false });
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : 'No pudimos enviar la solicitud.';
    } finally {
      this.submitting = false;
    }
  }
}
