import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TrackServicePart } from '../../../../../../../../models/afterSaleService/trackService/trackServicePart';
import { ButtonConfig } from '../../../../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PartService } from '../../../../../../../../core/services/afterSaleService/partService/part.service';

@Component({
  selector: 'waiting-part-modal',
  standalone: false,
  templateUrl: './waiting-part-modal.component.html',
  styleUrl: './waiting-part-modal.component.scss'
})
export class WaitingPartModalComponent {
  @Input() svcId: number = 0;
  @Input() partWarrantyTypeId: number = 0;
  @Output() placeInParent = new EventEmitter<TrackServicePart>();
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading: boolean = false;
  searchForm!: FormGroup;
  activeTab: boolean = true;
  partList: TrackServicePart[] = [];
  constructor(private fb: FormBuilder, private partService: PartService) { }
  ngOnInit(): void {
    this.initForm();
  }
  setQty(qty: number, selectedItem: TrackServicePart) {
    let finded = this.partList.find(x => x.partNo == selectedItem.partNo)
    if (finded == undefined)
      return;
    finded.qty = qty;
  }
  addItemToParent(selectedItem: TrackServicePart) {
    this.placeInParent.emit(selectedItem);
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    if (!this.searchForm.valid)
      return;
    this.retrivePartList();
  }
  retrivePartList() {
    const { orderNo, partNo, partName } = this.searchForm.value;

    this.loading = true;
    this.partService.getWaitingModalItem({ orderNo: orderNo, partNo: partNo, partName: partName, svcId: this.svcId }
    ).subscribe(response => {
      this.partList = response.map((item) => { return { partName: item.partName, partNo: item.partNo, price: item.price, transNo: item.transNo, qty: 1 } });
      this.loading = false;
    })
  }
  private initForm() {
    this.searchForm = this.fb.group({
      orderNo: [''],
      partNo: [''],
      partName: [''],
    });
  }
}
