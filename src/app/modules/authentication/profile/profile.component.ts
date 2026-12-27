import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ButtonConfig } from '../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DropDownItem } from '../../../models/shared/dropdownItem';
import { SHIRTSIZELIST } from '../../../shared/constants/dropdownItems.constant';
import { ToastService } from '../../../core/services/others/toast/toast.service';
import { UtilityService } from '../../../core/services/others/utility/utility.service';
import { AuthService } from '../../../core/services/auth/auth-service';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { UploaderItem } from '../../../models/shared/uploaderItem';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  @ViewChild('upl') upl!: ElementRef
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' }
  form!: FormGroup;
  profileImageBinary!: string;
  loading: boolean = false;
  shirtSizeList: DropDownItem[] = SHIRTSIZELIST;
  uploaderConfig: UploaderItem = { hasFile: false, title: 'تصویر پروفایل', titleId: 0, enableDelete: false }
  imageSrc: string | ArrayBuffer | null = null;
  constructor(
    private fb: FormBuilder,
    private utilityService: UtilityService,
    private toastService: ToastService,
    private mainService: ProfileService,
  ) {
    this.initForm();
  }
  ngOnInit(): void {
    this.fillForm();
  }
  submitForm() {
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    console.log(this.form.value, 'form value');
    this.modifyProfile();
  }

  onFileChange(event: any): void {
    const input = event.target as HTMLInputElement;
    debugger;
    if (input.files && input.files.length > 0) {
      this.form.controls['profileImage'].setValue(input.files[0]);
      this.previewImage(input.files[0]);
    }
  }
  openUploader = () => this.upl.nativeElement.click();
  previewImage(file: File): void {
    if (!file.type.match(/image\/(jpeg|jpg|png|gif)/)) {
      alert('Only JPG, PNG or GIF images are allowed!');
      this.clearPreview();
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imageSrc = e.target?.result || null;
    };
    reader.readAsDataURL(file);
  }
  clearPreview(): void {
    this.imageSrc = null;
    // Reset file input to allow selecting same file again
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  }
  private fillForm() {
    this.mainService.detail().subscribe((response) => {
      this.profileImageBinary = response.profileImage;
      this.form.get('shirtSizeId')?.setValue(response.shirtSizeId);
      this.form.get('economicNumber')?.setValue(response.economicNumber);
      this.form.get('accountNumber')?.setValue(response.accountNumber);
      this.form.get('postalCode')?.setValue(response.postalCode);
      this.form.get('address')?.setValue(response.address);
    });
  }
  private modifyProfile() {
    this.loading = true;
    const { shirtSizeId, accountNumber, economicNumber, postalCode } = (this.form.value);
    //{accountNumber:accountNumber,economicNumber:economicNumber,postalCode:postalCode,shirtSizeId:shirtSizeId}
    this.mainService.modify(this.utilityService.convertModelToFormData(this.form.value)).subscribe((response: any) => {
      this.toastService.showSuccess(response.message);
      this.loading = false;
    });
  }
  private initForm() {
    this.form = this.fb.group({
      shirtSizeId: [0, [Validators.required, Validators.min(1)]],
      economicNumber: [null],
      accountNumber: [null, Validators.required],
      postalCode: [null, Validators.required],
      address: [null, Validators.required],
      profileImage: [null],
    });
  }
}
