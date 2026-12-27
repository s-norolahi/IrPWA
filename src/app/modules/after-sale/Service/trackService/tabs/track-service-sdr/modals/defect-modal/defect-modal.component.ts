import { Component, EventEmitter, OnInit, Output, ViewChildren } from '@angular/core';
import { Defect } from '../../../../../../../../models/afterSaleService/trackService/sdr';
import { ButtonConfig } from '../../../../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SdrService } from '../../../../../../../../core/services/afterSaleService/trackService/sdrService/sdr.service';

@Component({
  selector: 'defect-modal',
  standalone:false,
  templateUrl: './defect-modal.component.html',
  styleUrl: './defect-modal.component.scss'
})


export class DefectModalComponent implements OnInit {
  @Output() placeInParent = new EventEmitter<Defect>();  
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  searchForm!: FormGroup;
  loading:boolean=false;
  currentProductId:number=0;
  defectList: Defect[] = [];
  constructor(private fb: FormBuilder,private sdrService:SdrService) { }
  ngOnInit(): void {
    this.initForm();
  }  
  addItemToParent(selectedItem: Defect) {    
    this.placeInParent.emit(selectedItem);
  }  
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveDefectList();
  }
  private initForm() {
    this.searchForm = this.fb.group({
      title: [''],
    });
  }
  retriveDefectList() {    
    this.loading = true;
    this.sdrService.getModalItemsDefect({title:this.searchForm.value.title,productId:this.currentProductId}).subscribe(response => {
      this.defectList = response;
      this.loading = false;
    })
  }
}
