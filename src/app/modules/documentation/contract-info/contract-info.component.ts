import { Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-contract-info',
standalone:false,
  templateUrl: './contract-info.component.html',
  styleUrl: './contract-info.component.scss'
})
export class ContractInfoComponent {
 
  contractAccepted = false;
  contractHtml:string=`<h5>hi</h5>`;
  videoData: Blob | null = null;
  pdfData: File | null = null
  verifyKey:string='';
  isConfirmProfile:boolean=false;
  isConfirmDocuments:boolean=false;
  onContractAccepted() {
    this.contractAccepted = true;
  }

  onVideoReady(data: Blob | null) {    
    this.videoData = data;
  }
  onPdfConfirmed(data:File | null){
    this.pdfData=data
    alert('pdf is ok');
  }
  setVerifyKey(data:string){    
    this.verifyKey=data;
  }
  get videoSize(){
    if(this.videoData == null)
      return '';
    const sizeMB = (this.videoData.size / (1024 * 1024)).toFixed(2);
    return sizeMB + ' MB';
  }
  
  

}