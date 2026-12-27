import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ButtonConfig } from '../../../../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Repair, Symptom } from '../../../../../../../../models/afterSaleService/trackService/sdr';
import { SdrService } from '../../../../../../../../core/services/afterSaleService/trackService/sdrService/sdr.service';

@Component({
  selector: 'symptom-modal',
  standalone:false,
  templateUrl: './symptom-modal.component.html',
  styleUrl: './symptom-modal.component.scss'
})

export class SymptomModalComponent implements OnInit {
  @Output() placeInParent = new EventEmitter<Symptom>();  
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  searchForm!: FormGroup;
  loading:boolean=false;
  currentProductId:number=0;
  symptomList: Symptom[] = [];
  constructor(private fb: FormBuilder,private sdrService:SdrService) { }
  ngOnInit(): void {
    this.initForm();
  }  
  addItemToParent(selectedItem: Symptom) {    
    this.placeInParent.emit(selectedItem);
  }  
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveSymptomList();
  }
  private initForm() {
    this.searchForm = this.fb.group({
      title: [''],
    });
  }
  retriveSymptomList() {    
    this.loading = true;
    this.sdrService.getModalItemsSymptom({title:this.searchForm.value.title,productId:this.currentProductId}).subscribe(response => {
      this.symptomList = response;
      this.loading = false;
    })
  }
}
