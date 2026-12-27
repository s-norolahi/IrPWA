import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TechnicianModalGridItem } from '../../../../../../../models/afterSaleService/technician/technicianModalGridItem';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TechnicianService } from '../../../../../../../core/services/afterSaleService/technician/technician.service';
import { ButtonConfig } from '../../../../../../../models/shared/buttonConfig';

@Component({
  selector: 'technicin-modal',
  standalone:false,
  templateUrl: './technicin-modal.component.html',
  styleUrl: './technicin-modal.component.scss'
})
export class TechnicinModalComponent {
  @Input() svcId:number=0;
  @Output() placeInParent = new EventEmitter<TechnicianModalGridItem>();
  searchForm!: FormGroup;
  loading:boolean=false;
  
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  mainList: TechnicianModalGridItem[] = [];  
  constructor(private fb: FormBuilder, private mainService: TechnicianService) {   
  }
  ngOnInit(): void {
    this.initForm();
    this.retrivePartList();
  }
  submitForm() {
    this.searchForm.markAllAsTouched();    
    if(!this.searchForm.valid)
      return;
    this.retrivePartList();
  }
  retrivePartList() {    
    const {techCode,techName}=this.searchForm.value;
    
    this.loading = true;
    this.mainService.getModalItems({orderNo:techCode,techName:techName,svcId:this.svcId}      
    ).subscribe(response => {
      this.mainList = response;
      this.loading = false;
    })
  }
  addItemToParent(selectedItem: TechnicianModalGridItem) {    
    this.placeInParent.emit(selectedItem);
  }
  private initForm() {
    this.searchForm = this.fb.group({      
      techName: [''],
      techCode: [''],      
    });
  }
}
