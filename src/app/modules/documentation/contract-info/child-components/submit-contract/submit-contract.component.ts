import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TechContractService } from '../../../../../core/services/techContract/tech-contract.service';
import { ToastService } from '../../../../../core/services/others/toast/toast.service';
import { Router } from '@angular/router';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';

@Component({
  selector: 'app-submit-contract',
  standalone: false,
  templateUrl: './submit-contract.component.html',
  styleUrl: './submit-contract.component.scss'
})
export class SubmitContractComponent {
 @Output() refuseVideo = new EventEmitter<any>;
  @Input() video!: Blob;
  @Input() faceImage!: string;
  @Input() pdfData!: File | null;
  @Input() verifyKey:string='';
  sendFileLoading: boolean = false;
  contractId = 1;
submitConfig: ButtonConfig = { label: 'ثبت نهایی قرارداد', class: 'SaveBtnTrackService' }
prevStepConfig: ButtonConfig = { label: 'مرحله قبل', class: 'SaveBtnTrackService' }
  constructor(
    private techContractService: TechContractService,
    private toastService: ToastService,
    private router: Router,
  ) { }

  submit() {
   // alert(this.verifyKey);
    this.sendFileLoading = true;
    const formData = new FormData();
    const videoFile = new File([this.video], 'kyc-video.webm', {
      type: 'video/webm'
    });
    //formData.append('contractVideo', this.video, 'authorization-video.webm');
    formData.append('contractVideo', videoFile);

    formData.append("faceImage", this.faceImage);

    //formData.append("contractFile", this.pdfData);

    formData.append("verifyKey", this.verifyKey);

    this.techContractService.add(formData).subscribe(
      {
        next: (data: any): void => {
          this.sendFileLoading = false;
          this.toastService.showSuccess('اطلاعات با موفقیت ذخیره شد');
          this.router.navigate(['dashboard']);

        },
        error: (): void => { this.sendFileLoading = false; }
      }


    );

  }
}
