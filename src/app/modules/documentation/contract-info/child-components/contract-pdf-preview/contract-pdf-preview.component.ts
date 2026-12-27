import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, Sanitizer, ViewChild } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { CONTRACT_DATA } from '../../../../../shared/constants/dropdownItems.constant';
import { ContractData } from '../../../../contract/contractData';
@Component({
  selector: 'app-contract-pdf-preview',
  standalone: false,
  templateUrl: './contract-pdf-preview.component.html',
  styleUrl: './contract-pdf-preview.component.scss'
})
export class ContractPdfPreviewComponent implements OnDestroy {
  @Input() title = 'Contract Authorization';
  @Input() contractHtml = '';
  @Input() signatureDataUrl: string | null = null;
  @Input() contractDate = new Date().toLocaleString();
  contract: ContractData = CONTRACT_DATA;
  @Output() pdfGenerated = new EventEmitter<File>();
  @Output() confirmed = new EventEmitter<File>();

  @ViewChild('pdfContent') pdfContentRef!: ElementRef<HTMLDivElement>;

  isGenerating = false;
  errorMessage = '';

  pdfBlob: Blob | null = null;
  pdfFile: File | null = null;
  pdfPreviewUrl: string | null = null;
  /**
   *
   */
  constructor( private  sanitizer:Sanitizer) {
    

  }
  async ngAfterViewInit() {
    await this.generatePdf();
  }
  async generatePdf(): Promise<void> {
    this.errorMessage = '';
    this.isGenerating = true;

    try {
      const element = this.pdfContentRef?.nativeElement;
      if (!element) {
        throw new Error('PDF content element not found.');
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');

      // const pdf = new jsPDF('p', 'mm', 'a4');
      const pdf = new jsPDF({
  orientation: 'p',
  unit: 'mm',
  format: 'a4',
  compress: true
});
      const pdfWidth = 210;
      const pdfHeight = 297;

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      const pdfBlob = pdf.output('blob');
      const fileName = `signed-contract-${Date.now()}.pdf`;
      const pdfFile = new File([pdfBlob], fileName, {
        type: 'application/pdf'
      });

      if (this.pdfPreviewUrl) {
        URL.revokeObjectURL(this.pdfPreviewUrl);
      }

      this.pdfBlob = pdfBlob;
      this.pdfFile = pdfFile;
      this.pdfPreviewUrl = URL.createObjectURL(pdfBlob);;

      this.pdfGenerated.emit(pdfFile);
    } catch (error: any) {
      console.error(error);
      this.errorMessage = error?.message || 'Failed to generate PDF.';
    } finally {
      this.isGenerating = false;
    }
  }

  downloadPdf(): void {
    if (!this.pdfBlob || !this.pdfFile) return;

    const url = URL.createObjectURL(this.pdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = this.pdfFile.name;
    a.click();
    URL.revokeObjectURL(url);
  }

  confirmPdf(): void {
    if (!this.pdfFile) return;
    this.confirmed.emit(this.pdfFile);
  }

  ngOnDestroy(): void {
    if (this.pdfPreviewUrl) {
      URL.revokeObjectURL(this.pdfPreviewUrl);
    }
  }
}