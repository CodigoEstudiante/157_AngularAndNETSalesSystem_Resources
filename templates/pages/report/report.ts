import { Component, effect, signal } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule, MatRadioChange } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';


@Component({
  imports: [
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatTabsModule,
    MatCardModule,
    FormsModule,
    FormField
  ],
  selector: 'app-report',
  styleUrl: './report.scss',
  templateUrl: './report.html',
})


export class Report {
  protected selectedTabIndex = signal<number>(0);
  protected reportTypeSelected = signal<string | null>(null);

  constructor() {
    effect(() => {
      if (this.selectedTabIndex() == 0)
        this.filtersModel.set(this.initialData);

      console.log(this.reportTypeSelected());
    })
  }

  private initialData = {
    startDate: '',
    endDate: '',
    paymentMethod: 'all',
    categoryId: 0
  }
  filtersModel = signal(this.initialData);
  filtersForm = form(this.filtersModel);


  // Datos de ejemplo. Se cargarán desde la API.
  readonly categories = [
    { id: 1, name: 'Accessories' },
    { id: 2, name: 'Computers' },
    { id: 3, name: 'Monitors' }
  ];

  readonly paymentMethods = [
    { value: 'all', label: 'All payment methods' },
    { value: 'Cash', label: 'Cash' },
    { value: 'Credit Card', label: 'Credit Card' },
    { value: 'Debit Card', label: 'Debit Card' },
    { value: 'Bank Transfer', label: 'Bank Transfer' }
  ];



  exportToExcel(): void {
    if (!this.reportTypeSelected()) {
      return;
    }

    const { startDate, endDate, paymentMethod, categoryId } = this.filtersForm().value();
    if (
      this.reportTypeSelected() === 'sales' &&
      startDate != '' &&
      endDate != ''
    ) {
      alert(`${startDate} - ${endDate}`)
      return;
    }

    if (
      this.reportTypeSelected() === 'products'
    ) {
      alert(`${categoryId}`)
      return;
    }


    // // Pendiente: llamar al servicio HTTP que solicita el Excel a la Web API.
    // console.log('Report type:', this.reportTypeSelected());
    // console.log('Filters:', filters);
  }
}
