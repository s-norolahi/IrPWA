import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrackServiceMoreInfo } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { UtilityService } from '../../../../../../core/services/others/utility/utility.service';
import { TrackServiceService } from '../../../../../../core/services/afterSaleService/trackService/track-service.service';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';
import { DropDownItem } from '../../../../../../models/shared/dropdownItem';
import { CAPTYPELIST, CHIMNEYTYPELIST, INSTALLPLACELIST, PANELTYPELIST, USETYPELIST } from '../../../../../../shared/constants/dropdownItems.constant';
import { ModifyMoreInfo } from '../../../../../../models/afterSaleService/trackService/modifyMoreInfo';

@Component({
  selector: 'app-track-service-more-info',
  standalone:false,
  templateUrl: './track-service-more-info.component.html',
  styleUrl: './track-service-more-info.component.scss'
})
export class TrackServiceMoreInfoComponent implements OnInit {
  @Output() hideLoading = new EventEmitter<any>();
  form!: FormGroup;
  @Input() currentSvcId:number=0;
  @Input() selectedItem!:TrackServiceMoreInfo;
  chimneyTypeList: DropDownItem[] =CHIMNEYTYPELIST;
  usedTypeList: DropDownItem[] = USETYPELIST;
  installPlaceList: DropDownItem[] = INSTALLPLACELIST;
  panelTypeList: DropDownItem[] = PANELTYPELIST;
  capTypeList: DropDownItem[] = CAPTYPELIST;
  constructor(private fb: FormBuilder,
    private utility: UtilityService,
    private trackService: TrackServiceService,
    private toastService: ToastService) {
  }
  ngOnInit(): void {
    this.initForm();
  }
  private initForm() {
    this.form = this.fb.group({
      chimneyDiameter: [0],
      chimneyHeight: [0],
      horizentalLength: [0],
      kneeyQty: [0],      
      changeDate: [null],
      useTypeId: [0],
      installPlaceId: [0],
      capTypeId: [0],
      chimneyTypeId: [0],
      installDate: [null],
      distanceA: [0],
      distanceB: [0],
      distanceC: [0],
      distanceD: [0],
      distanceE: [0],
      metraj: [0],
      panelTypeId: [0],      
    });
    
  }
  submit() {
    this.form.markAllAsTouched();
    console.log(this.form.value, 'form value');
    if (!this.form.valid)
      return;
    this.modifyMoreInfo();
  }
  fillForm(initValues:TrackServiceMoreInfo){
   
    this.selectedItem=initValues;
    this.utility.fillForm(this.form, initValues);

    
  } 
  private modifyMoreInfo() {
  this.hideLoading.emit();    
     const {
      chimneyDiameter,chimneyHeight,horizentalLength,kneeyQty,changeDate,useTypeId,installPlaceId,capTypeId,
      chimneyTypeId,installDate,distanceA,distanceB,distanceC,distanceD,distanceE,metraj,panelTypeId} = this.form.value;
    const modifyMoreInfo: ModifyMoreInfo = {
      svcId:this.currentSvcId,
      capTypeId:capTypeId,
      changeDate:(changeDate=="" ||changeDate=="---" )?null:this.utility.gregurianDateShortNew(changeDate),
      chimneyDiameter:chimneyDiameter,
      chimneyHeight:chimneyHeight,
      chimneyTypeId:chimneyTypeId,
      distanceA:distanceA,
      distanceB:distanceB,
      distanceC:distanceC,
      distanceD:distanceD,
      distanceE:distanceE,
      horizontalLength:horizentalLength,
      installDate:(installDate=="" || installDate=="---")?null:this.utility.gregurianDateShortNew(installDate),      
      installPlaceId:installPlaceId,
      kneeyQty:kneeyQty,
      metraj:metraj,
      panelTypeId:panelTypeId,
      useTypeId:useTypeId
    }    
   
     this.trackService.modifyMoreInfo(modifyMoreInfo).subscribe((response: any) => this.toastService.showSuccess(response.data));
   }
}
