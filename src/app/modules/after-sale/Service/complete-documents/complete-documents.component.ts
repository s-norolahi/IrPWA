import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { CompleteDocumentsService } from '../../../../core/services/afterSaleService/completeDocuments/complete-documents.service';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'app-complete-documents',
  standalone: false,
  templateUrl: './complete-documents.component.html',
  styleUrl: './complete-documents.component.scss'
})
export class CompleteDocumentsComponent implements OnInit {
  form!: FormGroup;
  loading: boolean = false;
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' };
  attachments = { nationalCardImage: '', bankCardImage: '', businessLicenseImage: '', sanaImage: '' };
  constructor(
    private fb: FormBuilder,
    private toastService:ToastService,
    private completeDocumentService:CompleteDocumentsService,
    private utilityService:UtilityService
  ) {

  }
  ngOnInit(): void {
    this.initForm();
  }
  getImage(imageType: number) {
    this.completeDocumentService.getImage(imageType).subscribe(result => {
      switch (imageType) {
        case 8: this.attachments.nationalCardImage = result.fileContents; break;
        case 25: this.attachments.bankCardImage = result.fileContents; break;
        case 9: this.attachments.businessLicenseImage = result.fileContents; break;
        case 24: this.attachments.sanaImage = result.fileContents; break;
      }
    })
  }
  removeAttachment(imageType: number) {
    const result = confirm("Want to delete?");
    if (!result)
      return;
    this.completeDocumentService.deleteImage(imageType).subscribe(response => {
      this.resetAttachment(imageType);
    });
  }
  submitForm() {
    console.log(this.form,'form');
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    this.modify();
  }
  private initForm() {
    this.form = this.fb.group({
      nationalCardImage: ['', Validators.required],
      bankCardImage: ['', Validators.required],
      businessLicenseImage: ['', Validators.required],
      sanaImage: ['', Validators.required],
    });

  }
  private resetAttachment(attachmentTypeId: number) {
    switch (attachmentTypeId) {
      case 8: this.attachments.nationalCardImage =''; break;
      case 25: this.attachments.bankCardImage = ''; break;
      case 9: this.attachments.businessLicenseImage =''; break;
      case 24: this.attachments.sanaImage = ''; break;
    }
  }
  private modify() {
    const modifyObject = Object.assign({}, this.form.value);    
    this.loading = true;
    this.completeDocumentService.modify(this.utilityService.convertModelToFormData(modifyObject)).subscribe((response) => { this.toastService.showSuccess(response.message); this.loading = false; });
  }
}
