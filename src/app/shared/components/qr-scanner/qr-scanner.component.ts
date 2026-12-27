import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, VERSION, ViewChild } from '@angular/core';
import { ZXingScannerComponent, ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat, Result } from '@zxing/library';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ModalContainerComponent } from '../modal-container/modal-container.component';
import { ButtonModule } from 'primeng/button';
import { InputIconModule } from 'primeng/inputicon';
@Component({
  selector: 'app-qr-scanner',
  imports: [ZXingScannerModule, CommonModule, FormsModule, ModalContainerComponent,ButtonModule,InputIconModule],
  templateUrl: './qr-scanner.component.html',
  styleUrl: './qr-scanner.component.scss'
})
export class QrScannerComponent {
  @Output() sendToParent = new EventEmitter<any>;
  allowedFormats = [ BarcodeFormat.QR_CODE, BarcodeFormat.EAN_13, BarcodeFormat.CODE_128, BarcodeFormat.DATA_MATRIX /*, ...*/ ];
  // @ViewChild('scannerContainer') scannerContainer!: ModalContainerComponent;
  scannerEnabled = false;
  scannedData: string | null = null;
  toggleScanner(): void {
    this.scannerEnabled = !this.scannerEnabled;
    //if (this.scannerEnabled)
      //this.scannerContainer.showDialog();
  }

  onScanSuccess(data: string): void {
    this.sendToParent.emit(data)
    this.scannedData = data;
    this.scannerEnabled = false;
    //this.scannerContainer.closeDialog();
  }
}
