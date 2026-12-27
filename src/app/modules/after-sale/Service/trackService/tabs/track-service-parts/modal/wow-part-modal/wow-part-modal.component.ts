import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TrackServicePart } from '../../../../../../../../models/afterSaleService/trackService/trackServicePart';
import { ButtonConfig } from '../../../../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SdrService } from '../../../../../../../../core/services/afterSaleService/trackService/sdrService/sdr.service';
import { PartService } from '../../../../../../../../core/services/afterSaleService/partService/part.service';

@Component({
  selector: 'wow-part-modal',
  standalone: false,
  templateUrl: './wow-part-modal.component.html',
  styleUrl: './wow-part-modal.component.scss'
})
export class WowPartModalComponent implements OnInit {
  @Input() svcId: number = 0;
  @Input() partWarrantyTypeId: number = 0;
  @Output() placeInParent = new EventEmitter<TrackServicePart>();
  defaultTransTypeId:number=2;  
  activeTab: boolean = true;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  searchForm!: FormGroup;
  loading: boolean = false;
  partList: TrackServicePart[] = [];
  searchTypeList: any[] = [
    { label: 'با رفرنس', value: 1 },
    { label: 'کل قطعات', value: 2 },
    { label: 'قطعات همین سرویس', value: 3 }
  ]

  constructor(private fb: FormBuilder, private partService: PartService) { }
  ngOnInit(): void {
    this.initForm();
  }
  
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    console.log(this.svcId, 'svcId');
    console.log(this.partWarrantyTypeId, 'partWarrantyTypeId');
    this.retrivePartList();
  }
  retrivePartList() {    
    const {transNo,partNo,partName,searchTypeId}=this.searchForm.value;
    this.activeTab = false;
    this.loading = true;
    this.partService.getModalItem({transNo:transNo,partNo:partNo,partName:partName,searchTypeId:searchTypeId,svcId:this.svcId,warrantyTypeId:this.partWarrantyTypeId}      
    ).subscribe(response => {
      this.partList = response.map((item)=>{return{partName:item.partName,partNo:item.partNo,price:item.price,qty:1,transNo:item.transNo}});
      this.loading = false;
    })
  }
  addItemToParent(selectedItem: TrackServicePart) {
    console.log(selectedItem, 'selected item');
    this.placeInParent.emit(selectedItem);
  }
  setQty(qty: number, selectedItem: TrackServicePart) {
    let finded = this.partList.find(x => x.partNo == selectedItem.partNo)
    if (finded == undefined)
      return;
    finded.qty = qty;
  }
  resetForm() {
    //this.searchForm.reset();
   // this.searchForm.get('serviceTypeId')?.setValue(this.defaultTransTypeId);
  }
  private initForm() {
    this.searchForm = this.fb.group({
      transNo: [''],
      partNo: [''],
      partName: [''],
      searchTypeId: [1, [Validators.required]],
    });
  }
}
