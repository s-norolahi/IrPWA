export interface AddOrderItem {
    orderId: number,    
    partNo: string,
    qty: number,
}
export interface EditOrderItem{
    orderId:number,    
    OrderDetailId:number
    partNo: string,
    qty: number,
}
export interface RemoveOrderItem{
    orderId:number,    
    OrderDetailId:number
}