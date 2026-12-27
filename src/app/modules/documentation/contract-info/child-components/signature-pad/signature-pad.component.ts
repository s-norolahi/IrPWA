import { AfterViewInit, Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import SignaturePad from 'signature_pad';
@Component({
  selector: 'app-signature-pad',
  standalone:false,
  templateUrl: './signature-pad.component.html',
  styleUrl: './signature-pad.component.scss'
})
export class SignaturePadComponent implements AfterViewInit {

  @ViewChild('canvas') canvas!: ElementRef;

  @Output() signatureReady = new EventEmitter<string>();

  signaturePad!: SignaturePad;

  ngAfterViewInit() {

    this.signaturePad =
      new SignaturePad(this.canvas.nativeElement);

  }

  clear() {

    this.signaturePad.clear();

  }

  save() {

    const image = this.signaturePad.toDataURL();

    this.signatureReady.emit(image);

  }

}
