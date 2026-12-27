import { NgModule } from "@angular/core";
import { MenuModule } from 'primeng/menu';
import { GridviewComponent } from "./components/gridview/gridview.component";
import { ButtonModule } from "primeng/button";
import { CLayoutComponent } from "../layout/c-layout/c-layout.component";
import { TabViewModule } from 'primeng/tabview';
import { IconFieldModule } from "primeng/iconfield";
import { InputIconModule } from "primeng/inputicon";
import { CButtonComponent } from "./components/c-button/c-button.component";
import { CLabelComponent } from "./components/c-label/c-label.component";
import { CLabelCurrencyComponent } from "./components/c-label-currency/c-label-currency.component";
import { CSpinerComponent } from "./components/c-spiner/c-spiner.component";
import { CardModule } from 'primeng/card';
import { CustomGaugeComponent } from "./components/custom-gauge/custom-gauge.component";
import { CInputComponent } from "./components/c-input/c-input.component";
import { CDropDownComponent } from "./components/c-drop-down/c-drop-down.component";
import { ReactiveFormsModule } from "@angular/forms";
import { SLabelComponent } from "./components/s-label/s-label.component";
import { CUploaderComponent } from "./components/c-uploader/c-uploader.component";
import { PDatePickerComponent } from "./components/p-date-picker/p-date-picker.component";

import { ModalContainerComponent } from "./components/modal-container/modal-container.component";
import { QrScannerComponent } from "./components/qr-scanner/qr-scanner.component";
import { TableModule } from "primeng/table";
import { ChipsModule } from 'primeng/chips';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputGroupModule } from 'primeng/inputgroup';
import { CImageComponent } from "./components/c-image/c-image.component";
import { CTextareaComponent } from "./components/c-textarea/c-textarea.component";
import { CAutoCompleteComponent } from "./components/c-auto-complete/c-auto-complete.component";
import { AccordionModule } from 'primeng/accordion';
import { RecyclerComponent } from "./components/recycler/recycler.component";
import { FloatLabelModule } from 'primeng/floatlabel';
import { BackButtonComponent } from "./components/back-button/back-button.component";
import { CLabelCommentComponent } from "./components/c-label-comment/c-label-comment.component";
import { InputNumber } from "primeng/inputnumber";
import { CInputNumberComponent } from "./components/c-input-number/c-input-number.component";
import { CSwitchComponent } from "./components/c-switch/c-switch.component";
import { CToggleComponent } from "./components/c-toggle/c-toggle.component";
import { CRadioComponent } from "./components/c-radio/c-radio.component";
import { CUploaderListComponent } from "./components/c-uploader-list/c-uploader-list.component";
import { SUploaderComponent } from "./components/s-uploader/s-uploader.component";
import { TextareaLabelComponent } from "./components/textarea-label/textarea-label.component";
import { ProgressBarModule } from 'primeng/progressbar';

@NgModule({
    imports: [
        GridviewComponent,
        ButtonModule,
        MenuModule,
        CLayoutComponent,
        TabViewModule,
        IconFieldModule,
        InputIconModule,
        CButtonComponent,
        CLabelComponent,        
        CLabelCurrencyComponent,
        CSpinerComponent,
        CardModule,
        CustomGaugeComponent,
        CInputComponent,
        CImageComponent,
        CDropDownComponent,
        ReactiveFormsModule,
        SLabelComponent,
        CUploaderComponent,
        PDatePickerComponent,
        ModalContainerComponent,
        QrScannerComponent,
        OverlayPanelModule,
        ChipsModule,
        InputGroupAddonModule,
        AccordionModule,
        InputGroupModule,
        CTextareaComponent,
        CAutoCompleteComponent,
        RecyclerComponent,
        BackButtonComponent,
        CLabelCommentComponent,
        CInputNumberComponent,
        CSwitchComponent,
        CToggleComponent,
        CRadioComponent,
        CUploaderListComponent,
        SUploaderComponent,
        TextareaLabelComponent,
        ProgressBarModule 
        
    ],
    exports: [
        GridviewComponent,
        CLayoutComponent,
        TabViewModule,
        IconFieldModule,
        InputIconModule,
        CButtonComponent,
        CLabelComponent,
        CLabelCurrencyComponent,
        CSpinerComponent,
        CustomGaugeComponent,
        CardModule,
        CInputComponent,
        CDropDownComponent,
        ReactiveFormsModule,
        SLabelComponent,
        CUploaderComponent,
        PDatePickerComponent,
        ModalContainerComponent,
        MenuModule,
        QrScannerComponent,
        CImageComponent,
        ButtonModule,
        TableModule,
        OverlayPanelModule,
        ChipsModule,
        AccordionModule,
        InputGroupModule,
        InputGroupAddonModule,
        CTextareaComponent,
        CAutoCompleteComponent,
        RecyclerComponent,
        BackButtonComponent,
        CLabelCommentComponent,
        CInputNumberComponent,
        CSwitchComponent,
        CToggleComponent,
        CRadioComponent,
        CUploaderListComponent,
        SUploaderComponent,TextareaLabelComponent,
        ProgressBarModule
    ]

})
export class SharedModule { }