import { Component, ComponentFactoryResolver, ComponentRef, EventEmitter, Input, Output, ViewChild, ViewContainerRef } from '@angular/core';
import { CInputComponent } from '../c-input/c-input.component';
import { CUploaderComponent } from '../c-uploader/c-uploader.component';
import { CommonModule } from '@angular/common';
import { SUploaderComponent } from '../s-uploader/s-uploader.component';
import { UploaderItem } from '../../../models/shared/uploaderItem';


@Component({
  selector: 'c-uploader-list',
  imports: [CommonModule],
  templateUrl: './c-uploader-list.component.html',
  styleUrl: './c-uploader-list.component.scss'
})
export class CUploaderListComponent {
  @ViewChild('uploadersContainer', { read: ViewContainerRef, static: true }) uploadersContainer!: ViewContainerRef;
  @Output() downloadFromParent=new EventEmitter<number>;
  @Output() deleteFromParent=new EventEmitter<number>;
  @Input() items: UploaderItem[] = [];
  // [
  //   { hasFile: true, title: 'تصویر صفحه نمایش روشن', titleId: 1 },
  //   { hasFile: true, title: 'تصویر پلمپ راست دستگاه', titleId: 2 },
  //   { hasFile: false, title: 'تصویر پلمپ چپ دستگاه', titleId: 3 },
  //   { hasFile: false, title: 'تصویر شماره سریال', titleId: 4 }
  // ];
  private componentRef!: ComponentRef<SUploaderComponent>;
  constructor(private container: ViewContainerRef) {}


  clearUploaders(){
    this.container.clear();
  }
  appendUploaders() {
    this.items.forEach(element => {
      this.componentRef = this.container.createComponent(SUploaderComponent);
      this.componentRef.instance.config = element;
      this.componentRef.instance.sendToParent.subscribe((uploadserItem:UploaderItem)=>this.setFileToList(uploadserItem));
      this.componentRef.instance.downloadFromParent.subscribe((titleId:number)=>this.showFile(titleId));
      this.componentRef.instance.removeFromParent.subscribe((titleId:number)=>this.removeFile(titleId));
      this.componentRef.instance.clearFromParent.subscribe((uploadserItem:UploaderItem)=>this.removeFromFileList(uploadserItem));
      
    });

  }
   setFileToList = (item: UploaderItem) => {
    const finded = this.items.find(x => (x.titleId == item.titleId));
    if (finded)
      finded.file = item.file;
   
  }
  removeFromFileList = (item: UploaderItem) => {
    const finded = this.items.find(x => (x.titleId == item.titleId));
    if (finded)
      finded.file = null;   
  }
  showFile=(titleId:number)=>this.downloadFromParent.emit(titleId);
  removeFile=(titleId:number)=>this.deleteFromParent.emit(titleId);
    // Optional: Cleanup when done
    ngOnDestroy() {
      if (this.componentRef) {
        this.componentRef.destroy(); 
      }
    }
}

