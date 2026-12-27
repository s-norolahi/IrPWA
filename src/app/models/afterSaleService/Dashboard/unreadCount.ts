export interface UnreadCount {
    type: UnreadType,
    count:number
}
export enum UnreadType {    
    AddressAllocation= 'AddressAllocation', /*تخصیص آدرسس*/
    TrackService= 'TrackService', /*انجام سرویس*/
    Order= 'Order', /*سفارش قطعه*/
    Voucher= 'Voucher', /*ثبت واریزی*/
    News='News' /*اخبار*/
}