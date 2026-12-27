import { Defect, Repair, Symptom } from "./sdr"
import { TrackServicePart, TrackServiceWaitingPart } from "./trackServicePart"

export interface TrackServiceGridItemDetail{
   customerTab:TrackServiceCustomer,
   statusTab:TrackServiceStatus
   sdrTab:TrackServiceSdr,
   partTab:TrackServicePartTab,
   priceTab:TrackServicePrice,
   moreInfoTab:TrackServiceMoreInfo,
   attachmentTab:TrackServiceAttachment[]
}
export interface TrackServiceCustomer{
    customerName?:string    
    city?:string
    region?:string
    parish?:string
    mobile?:string
    secondMobile?:string
    homeTel?:string
    secondHomeTel?:string
    address?:string
    nationalTypeId?:number
    nationalCode?:string
    
}
export interface TrackServiceStatus{
    svcId:number,
    serviceTypeId:number,
    brandId:number,
    productId:number,
    modelId:number,
    modelCode:string,
    statusId:number,
    warrantyTypeId:number,
    pendId:number,
    technicianName:string,
    serialNumber:string,
    outSerialNumber:string,
    chimenySerialNumber:string,
    technicianComment:string,
    customerComment:string,
    receiptComment:string,
    hasSerial2:boolean
}
export interface TrackServiceSdr{
    symptompList:Symptom[],
    defectList:Defect[],
    repairList:Repair[]
}
export interface TrackServicePartTab{
    warrantyList:TrackServicePart[],
    outWarrantyList:TrackServicePart[],
    waitingList:TrackServiceWaitingPart[],
}
export interface TrackServicePrice{
    warrantyFreight:number, /*اجرت گارانتی*/
    warrantyPart:number,/*قطعات گارانتی*/
    warrantyTotal:number, /*کل گارانتی*/
    confirmedTotal:number, /*کل تاییدی*/
    confirmedTransNo:string, /*سند تاییدی*/
    outWarrantyFreight:number, /*اجرت غیر گارانتی*/
    outWarrantyPart:number, /*قطعات غیر گارانتی*/
    outWarrantyOther:number, /*سایر هزینه های غیر گارانتی*/
    outWarrantyDiscount:number, /*تخفیف غیر گارانتی*/
    tax:number, /*مالیات*/
    customerPayment:number, /*پرداختی مشتری*/
    otherComment:string /*توضیحات سایر هزینه ها*/
}
export interface TrackServiceMoreInfo{
    chimneyDiameter:number,
    chimneyHeight:number,
    horizentalLength:number,
    kneeyQty:number,
    capTypeId:number,
    changeDate:Date|null,
    useTypeId:number,
    installPlaceId:number,
    chimneyTypeId:number,
    installDate:Date|null,
    distanceA:number,
    distanceB:number,
    distanceC:number,
    distanceD:number,
    distanceE:number,
    metraj:number,
    panelTypeId:number
}
export interface TrackServiceAttachment{
    imageTitleId:number,
    imageTitle:string,
    hasFile:boolean,
    isRequired:boolean
} 