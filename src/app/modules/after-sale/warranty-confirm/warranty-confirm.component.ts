import { Component, OnInit } from '@angular/core';
import { ButtonConfig } from '../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingService } from '../../../core/services/others/loading/loading.service';
import { UtilityService } from '../../../core/services/others/utility/utility.service';
import { WarrantyConfirmService } from '../../../core/services/afterSaleService/warrantyConfirm/warranty-confirm.service';
import { KeyPair } from '../../../models/shared/keyPair';

@Component({
  selector: 'app-warranty-confirm',
  standalone: false,
  templateUrl: './warranty-confirm.component.html',
  styleUrl: './warranty-confirm.component.scss'
})
export class WarrantyConfirmComponent implements OnInit {
  loading:boolean=false;
  selectedId:number=0;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  searchForm!: FormGroup;
  list: KeyPair[] = [];
  uniqueIdList:number[]=[];
  activeTab: boolean = true;
  constructor(
    private fb: FormBuilder,
    private loadingService: LoadingService,
    private utilityService: UtilityService,
    private mainService: WarrantyConfirmService,
  ) {
  }
  ngOnInit(): void {
    this.initForm();
  }
  private initForm() {
    this.searchForm = this.fb.group({
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    this.retriveList();
  }
  retriveList() {
    const { from, to} = this.searchForm.value;    
    this.mainService.getItems(this.utilityService.gregurianDateShort(from), this.utilityService.gregurianDateShort(to)).subscribe(response => {
      this.list = response;
      this.loading = false;
      this.activeTab = false;
      this.uniqueIdList = Array.from(
        new Map(this.list.map((item)=>{return item.id}).map((value) => [value, value])).values()
      );
            
      console.log(this.uniqueIdList,'response');
    })
  }
  filteredList=(id:number)=>this.list.filter((item=>item.id==id));
}
