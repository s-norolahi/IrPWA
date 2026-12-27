import { Component, OnInit, signal } from '@angular/core';
import { AgentLetterTypeService } from '../../../core/services/afterSaleService/agentLetterType/agent-letter-type.service';
import { AgentLetterTypeGridItem } from '../../../models/afterSaleService/agentLetterType/agentLetterTypeGridItem';
import { UploaderItem } from '../../../models/shared/uploaderItem';
import { UtilityService } from '../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../core/services/others/toast/toast.service';
import { ButtonConfig } from '../../../models/shared/buttonConfig';

@Component({
  selector: 'app-agent-letter-type',
  standalone: false,
  templateUrl: './agent-letter-type.component.html',
  styleUrl: './agent-letter-type.component.scss'
})
export class AgentLetterTypeComponent implements OnInit {
  letterTypeList = signal<AgentLetterTypeGridItem[]>([]);
  loading: boolean = false;
  saveBtnConfig: ButtonConfig = { label: 'ذخیره', class: 'SaveBtnTrackService' }
  constructor(private mainService: AgentLetterTypeService, private utilityService: UtilityService, private toastService: ToastService) {

  }
  ngOnInit(): void {
    this.mainService.getGridItems().subscribe(result => this.letterTypeList.set(result));
  }
  getUploaderConfig(item: AgentLetterTypeGridItem) {
    return { hasFile: item.hasFile, title: item.title, titleId: item.id, enableDelete: false }
  }
  setTempFile(item: UploaderItem, letterTypeId: number) {
    if (item.file) {
      let finded = this.letterTypeList().find(x => x.id == letterTypeId);
      if (finded)
        finded.tempFile = item.file;
    }
  }
  clearTempFile(letterTypeId: number) {
    let finded = this.letterTypeList().find(x => x.id == letterTypeId);
    if (finded)
      finded.tempFile = null;
  }
  showImage(typeId: number) {
    this.mainService.getImage(typeId).subscribe(response => this.utilityService.showImage(response.fileContents));
  }
  statusTitle(statusId: number) {
    switch (statusId) {
      case 1:
        return 'باز'
        
      case 2:
        return 'تایید'
        
      case 3:
        return 'ابطال'
        
      default:
        return 'fhc'
        
    }
  }
  sendToApi(item: AgentLetterTypeGridItem) {
    console.log(item, 'item');
    item.loading = true;
    this.mainService.modify(this.utilityService.convertModelToFormData({ typeId: item.id, file: item.tempFile })).subscribe({
      next: (data: any): void => {
        item.loading = false;
        item.hasFile = true;
        item.tempFile=null;
        this.toastService.showSuccess('اطلاعات ذخیره شد');
      }, error: (err): void => {
        item.loading = false;
        item.tempFile=null;
      }
    });
  }
}
