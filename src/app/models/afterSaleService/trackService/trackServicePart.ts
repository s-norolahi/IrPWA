export interface TrackServicePart{    
    transNo:string,
    partNo:string,
    partName:string,
    qty:number,
    price:number,
}
export interface TrackServiceWaitingPart{
    orderNo:string,
    partNo:string,
    partName:string,
    qty:number,
    status:string,
}
export interface TrackServicePartCreate{
    svcId:number,
    transNo:string,
    partNo:string,
    qty:number,

}
export interface DeleteTrackServicePart{
    svcId:number,
    partNo:string,
}