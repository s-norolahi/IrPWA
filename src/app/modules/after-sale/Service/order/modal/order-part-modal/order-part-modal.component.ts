import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { OrderPartModalGridItem } from '../../../../../../models/afterSaleService/order/orderPartModalGridItem';
import { DropDownItem } from '../../../../../../models/shared/dropdownItem';
import { BaseInfoService } from '../../../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { PartService } from '../../../../../../core/services/afterSaleService/partService/part.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ButtonConfig } from '../../../../../../models/shared/buttonConfig';


@Component({
  selector: 'order-part-modal',
  standalone: false,
  templateUrl: './order-part-modal.component.html',
  styleUrl: './order-part-modal.component.scss'
})
export class OrderPartModalComponent implements OnInit{
  @Output() placeInParent = new EventEmitter<OrderPartModalGridItem>();
  @Input() fromRegisterOrder:boolean=true;
  activeIndex:number=0;
  showSlider:boolean=false;
  searchForm!:FormGroup;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading:boolean=false;
  responsiveOptions: any[] =[{
    breakpoint: '1199px',
    numVisible: 1,
    numScroll: 1
},
{
    breakpoint: '991px',
    numVisible: 1,
    numScroll: 1
},
{
    breakpoint: '767px',
    numVisible: 1,
    numScroll: 1
}];
  partList: OrderPartModalGridItem[] = [   ];  
  products:string[]=[   ];
  productList: DropDownItem[] = [];  
  constructor(private baseInfoService: BaseInfoService,private partService:PartService,private fb:FormBuilder) {        
  }
  ngOnInit(){
    this.initForm();
    this.retriveProductList();    
  }

  addItemToParent(selectedItem: OrderPartModalGridItem) {
    this.placeInParent.emit(selectedItem);
  }
  submitForm(){
    //console.log(this.searchForm.value);
    if(!this.searchForm.valid)
      return;
    this.retrivePartList();
  }
  setQty(qty: number, selectedItem: OrderPartModalGridItem) {
    let finded = this.partList.find(x => x.partNo == selectedItem.partNo)
    if (finded == undefined)
      return;
    finded.qty = qty;
  }
  setDefaultImage(index: number, part: OrderPartModalGridItem) {
    console.log(index, 'index');
    const finded = this.partList.find(x => x.partNo == part.partNo);
    if (finded)
      finded.defaultImageSrc = index;
  }
  setcarouselImages(part: OrderPartModalGridItem){
    this.products=part.imageList;
    this.showSlider=true;
  }
   retriveProductList() {
    this.baseInfoService.getProductList().subscribe(response => this.productList = response);
  }
  private initForm() {
    this.searchForm = this.fb.group({
      productId:['0'],
      orderNo: [''],
      partNo: [''],
      partName: [''],      
    });
  }
  private retrivePartList() {    
    const {productId,partNo,partName}=this.searchForm.value;
    
    this.loading = true;
    this.partService.getOrderModalItem({productId:productId,partNo:partNo,partName:partName}      
    ).subscribe(response => {
      this.partList = response;
      this.activeIndex=-1;
      this.loading = false;
    })
  }
}
