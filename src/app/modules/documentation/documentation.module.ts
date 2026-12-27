import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentationRoutingModule } from './documentation-routing.module';
import { ContractInfoComponent } from './contract-info/contract-info.component';
import { SharedModule } from '../../shared/shared.module';
import { ContractViewerComponent } from './contract-info/child-components/contract-viewer/contract-viewer.component';
import { SignaturePadComponent } from './contract-info/child-components/signature-pad/signature-pad.component';
import { VideoAuthorizationComponent } from './contract-info/child-components/video-authorization/video-authorization.component';
import { SubmitContractComponent } from './contract-info/child-components/submit-contract/submit-contract.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AudioTestComponent } from './contract-info/child-components/audio-test/audio-test.component';
import { SpeechTestComponent } from './contract-info/child-components/speech-test/speech-test.component';
import { VideoCaptureComponent } from './contract-info/child-components/video-capture/video-capture.component';
import { ContractPdfPreviewComponent } from './contract-info/child-components/contract-pdf-preview/contract-pdf-preview.component';
import { ContractTemplateComponent } from './contract-info/child-components/contract-template/contract-template.component';
import { CompleteProfileComponent } from './contract-info/child-components/complete-profile/complete-profile.component';
import { ContractExtentionComponent } from './contract-info/child-components/contract-extention/contract-extention.component';
import { ContractDocumentsComponent } from './contract-info/child-components/contract-documents/contract-documents.component';



@NgModule({
  declarations: [
    ContractInfoComponent
    ,ContractViewerComponent,
    SignaturePadComponent,
    VideoAuthorizationComponent,
    AudioTestComponent,
    SpeechTestComponent,
    VideoCaptureComponent,
    ContractPdfPreviewComponent,
    ContractTemplateComponent,
    SubmitContractComponent,
    CompleteProfileComponent,
    ContractExtentionComponent,
    ContractDocumentsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    
    DocumentationRoutingModule
  ]
})
export class DocumentationModule { }
