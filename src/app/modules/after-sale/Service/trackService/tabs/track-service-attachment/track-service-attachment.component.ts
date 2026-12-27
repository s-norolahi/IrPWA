import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CUploaderListComponent } from '../../../../../../shared/components/c-uploader-list/c-uploader-list.component';
import { TrackServiceAttachment } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { TrackServiceService } from '../../../../../../core/services/afterSaleService/trackService/track-service.service';
import { UtilityService } from '../../../../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'track-service-attachment',
  standalone: false,
  templateUrl: './track-service-attachment.component.html',
  styleUrl: './track-service-attachment.component.scss'
})
export class TrackServiceAttachmentComponent {
  @Input() currentSvcId: number = 0;
  @Input() selectedItem: TrackServiceAttachment[] = [];
  @Output() hideLoading = new EventEmitter<any>();
  @ViewChild('uploaderList') uploaderList!: CUploaderListComponent;
 
  constructor(private trackService: TrackServiceService, private toastService: ToastService,private utilityService:UtilityService) {
  }
  showFile1(imageTitleId: any) {
    this.trackService.getImage(this.currentSvcId, parseInt(imageTitleId)).subscribe(result => {this.utilityService.showImage(result.fileContents);
      
    });
  }
  showFile(imageTitleId: any) {
  // Must happen directly inside the user's click event.
  const newTab = window.open('about:blank', '_blank');

  if (!newTab) {
    alert('Unable to open image tab. Popup blocked.');
    return;
  }

  newTab.document.write('<p>Loading image...</p>');

  this.trackService
    .getImage(this.currentSvcId, parseInt(imageTitleId, 10))
    .subscribe({
      next: result => {
        this.utilityService.showImage1(result.fileContents, newTab);
      },
      error: error => {
        newTab.close();
        alert(error);
      }
    });
}
  removeFile(imageTitleId: any) { this.trackService.deleteImage(this.currentSvcId,imageTitleId).subscribe(response=>
     this.toastService.showSuccess(response.data));
     this.refreshData();
    }
  submit = () => {
    console.log(this.uploaderList.items, 'uploader list items');
    let fileList=this.uploaderList.items.filter(x=>(x.file!=null && x.file !=undefined));
    const requiredFilesError=this.uploaderList.items.filter((item)=>(item.isrequired && (item.file==undefined || item.file==null )));
    let requiredFilesErrorString='';
    requiredFilesError.forEach(element => {
      requiredFilesErrorString=requiredFilesErrorString+element.title+','
    });
    if(fileList.length==0)
      {      
        this.toastService.showError('فایلی انتخاب نشده است');
        return;
      }
    if(requiredFilesErrorString!='')
    {
      this.toastService.showError(`لطفا فایلهای مربوط به ${requiredFilesErrorString} را بارگذاری نمایید`);
      return;
    }
    
    debugger;
    const formData = new FormData();
    fileList.forEach(element => {
      if (element.file) {
        formData.append('titleIds', element.titleId.toString());
        formData.append('attachments', element.file);
      }
    });
    formData.append('svcId', this.currentSvcId.toString());
   
    this.trackService.addAttachments(formData).subscribe(response => {
      this.toastService.showSuccess(response.data);
      this.refreshData();
      ; this.hideLoading.emit(); 
    });
  }
  refreshData = () => {
    debugger;
    this.trackService.getGridItemDetail(this.currentSvcId).subscribe((response) => {
      this.selectedItem = response.attachmentTab;
      this.uploaderList.clearUploaders();
      this.fillAttachmentList(this.selectedItem)
    });
  }
  fillAttachmentList = (initialValues: TrackServiceAttachment[]) => {    
    console.log(initialValues, 'fill attachments');   
    ; this.hideLoading.emit();
    this.uploaderList.items = this.selectedItem.map((item: TrackServiceAttachment) => { return { hasFile: item.hasFile, title: item.imageTitle, titleId: item.imageTitleId,isrequired:item.isRequired } });
    this.selectedItem = initialValues;
    this.uploaderList.appendUploaders();
  }
  
}
