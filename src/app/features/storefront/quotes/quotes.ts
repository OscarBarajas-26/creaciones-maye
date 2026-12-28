import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { QuoteListService } from '../../../core/services/quote-list.service';

@Component({
  selector: 'app-quotes',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './quotes.html',
  styleUrl: './quotes.scss'
})
export class Quotes {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly quoteList = inject(QuoteListService);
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

  submit(): void {
    this.submitted = true;
    if (this.form.invalid || !this.quoteList.items().length) {
      this.form.markAllAsTouched();
      return;
    }
    // Persistence is connected in the Supabase integration phase.
    this.quoteList.clear();
  }
}
