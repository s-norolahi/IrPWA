export interface CreateOrderModel {
    items: CreateOrderItem[];
    orderTypeId: number,
    serviceNo: number
}
export interface CreateOrderItem {
    partNumber: string,
    qty: number
}