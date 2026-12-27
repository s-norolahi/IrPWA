import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SerialService } from '../../../../core/services/afterSaleService/serialService/serial.service';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { QrScannerComponent } from '../../../../shared/components/qr-scanner/qr-scanner.component';
import { ModalContainerComponent } from '../../../../shared/components/modal-container/modal-container.component';

@Component({
  selector: 'app-serial-inquery',
  standalone: false,
  templateUrl: './serial-inquery.component.html',
  styleUrl: './serial-inquery.component.scss'
})
export class SerialInqueryComponent implements OnInit {
  form!: FormGroup;
  loading: boolean = false;
  saveBtn: ButtonConfig = { label: 'استعلام', theme: 'primary' }
  inqueryResult:string="";
  @ViewChild('qrScanner', { read: QrScannerComponent, static: false }) qrScanner!: QrScannerComponent;
  @ViewChild('scannerContainer') scannerContainer!: ModalContainerComponent;
  constructor(private serialService: SerialService, private fb: FormBuilder,) {
  }
  ngOnInit(): void {
    this.initForm();
  }
  submitForm() {
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    this.retriveSerialInfo(this.form.value.serialNumber);
  }
  private initForm() {
    this.form = this.fb.group({
      serialNumber: ['', Validators.required],
    })
  }
  retriveSerialInfo = (serialNo: string) => {
    if (serialNo == '') return;
    this.loading = true;
    this.serialService.getSerialWarrantyInfo(serialNo).subscribe((response) => {
      console.log(response, 'response');
      this.inqueryResult=response.inqueryResult;
      this.loading = false;
    });
  }
  readSerialNo(serial: any) {
    //alert(serial);
    this.scannerContainer.closeDialog();
    this.form.get('serialNumber')?.setValue(serial);
    
  }
  openQrCode() {
    this.scannerContainer.showDialog();
    this.qrScanner.toggleScanner();
  }
}
