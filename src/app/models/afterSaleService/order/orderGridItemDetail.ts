export interface PartOrderGridItemDetail {
    orderId:number,
    orderNo: string,
    orderStatus: string,    
    orderDate: string,
    serviceNo: string,
    orderType: string
    orderStatusId:number,
    orderItems: PartOrderItem[]

}
export interface PartOrderItem {
    id:number
    partNo: string,
    partName: string,
    qty: number,
    price: number
}