import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';


interface SaleDetail {
  product: string;
  quantity: number;
  price: number;
  total: number;
}

interface Sale {
  id: number;
  number: string;
  date: Date;
  customer: string;
  paymentMethod: string;
  subtotal: number;
  tax: number;
  total: number;
  details: SaleDetail[];
}

@Component({
  imports: [DatePipe,
    CurrencyPipe,
    MatButtonModule,
    MatDialogModule,
    MatIconModule],
  selector: 'app-sale-detail-dialog',
  styleUrl: './sale-detail-dialog.scss',
  templateUrl: './sale-detail-dialog.html',
})
export class SaleDetailDialog {
  readonly sale = inject<Sale>(MAT_DIALOG_DATA);
}
