
export interface Symptom{
    id:number,
    title:string
}
export interface Defect{
    id:number,
    title:string
}
export interface Repair{
    id:number,
    title:string,
    price:number,
    qty:number,
    paymentTypeId:number,
    paymentType:string
}
export interface CreateSdr{
    svcId:number,
    id:number,
    qty:number,
    paymentTypeId:number
}
export interface DeleteSdr{
    svcId:number,
    id:number,
}